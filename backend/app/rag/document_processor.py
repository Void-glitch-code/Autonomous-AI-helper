
from __future__ import annotations

import hashlib
import re
from dataclasses import asdict, dataclass
from pathlib import Path
from typing import Any

from transformers import AutoTokenizer, PreTrainedTokenizerBase


DEFAULT_TOKENIZER = "sentence-transformers/all-MiniLM-L6-v2"


@dataclass(frozen=True)
class DocumentChunk:
    chunk_id: str
    content: str
    source: str
    title: str
    heading_path: tuple[str, ...]
    chunk_index: int
    token_count: int
    content_hash: str

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


class MarkdownDocumentProcessor:
    def __init__(
        self,
        tokenizer: PreTrainedTokenizerBase | None = None,
        tokenizer_name: str = DEFAULT_TOKENIZER,
        chunk_size: int = 350,
        chunk_overlap: int = 50,
    ) -> None:
        if chunk_size <= 0:
            raise ValueError("chunk_size must be greater than zero.")

        if chunk_overlap < 0 or chunk_overlap >= chunk_size:
            raise ValueError(
                "chunk_overlap must be non-negative and smaller than chunk_size."
            )

        self.tokenizer = tokenizer or AutoTokenizer.from_pretrained(
            tokenizer_name
        )
        self.chunk_size = chunk_size
        self.chunk_overlap = chunk_overlap

    @staticmethod
    def _extract_sections(
        markdown: str,
    ) -> list[tuple[tuple[str, ...], str]]:
        sections: list[tuple[tuple[str, ...], list[str]]] = []
        heading_stack: list[tuple[int, str]] = []
        current_lines: list[str] = []
        fence_marker: str | None = None

        for line in markdown.splitlines():
            stripped = line.strip()
            fence_match = re.match(r"^(`{3,}|~{3,})", stripped)

            if fence_match:
                marker = fence_match.group(1)

                if fence_marker is None:
                    fence_marker = marker[0]
                elif marker[0] == fence_marker:
                    fence_marker = None

                current_lines.append(line)
                continue

            if fence_marker is not None:
                current_lines.append(line)
                continue

            heading_match = re.match(
                r"^(#{1,6})\s+(.+?)\s*#*\s*$",
                line,
            )

            if heading_match:
                if current_lines:
                    sections.append(
                        (
                            tuple(title for _, title in heading_stack),
                            current_lines,
                        )
                    )
                    current_lines = []

                level = len(heading_match.group(1))
                heading = heading_match.group(2).strip()

                while heading_stack and heading_stack[-1][0] >= level:
                    heading_stack.pop()

                heading_stack.append((level, heading))
            else:
                current_lines.append(line)

        if current_lines:
            sections.append(
                (
                    tuple(title for _, title in heading_stack),
                    current_lines,
                )
            )

        return [
            (heading_path, text)
            for heading_path, lines in sections
            if (text := "\n".join(lines).strip())
        ]

    def _split_tokens(self, text: str) -> list[list[int]]:
        token_ids = self.tokenizer.encode(
            text,
            add_special_tokens=False,
            truncation=False,
        )

        if not token_ids:
            return []

        chunks: list[list[int]] = []
        start = 0

        while start < len(token_ids):
            end = min(start + self.chunk_size, len(token_ids))
            chunks.append(token_ids[start:end])

            if end == len(token_ids):
                break

            start = end - self.chunk_overlap

        return chunks

    def process_file(
        self,
        file_path: str | Path,
        version: int = 1,
    ) -> list[DocumentChunk]:
        if version < 1:
            raise ValueError("version must be at least 1.")

        path = Path(file_path).resolve()

        if not path.is_file():
            raise FileNotFoundError(f"Document not found: {path}")

        if path.suffix.lower() != ".md":
            raise ValueError(f"Unsupported document format: {path.suffix}")

        markdown = path.read_text(encoding="utf-8")
        title = path.stem

        sections = self._extract_sections(markdown)
        chunks: list[DocumentChunk] = []

        for heading_path, section_text in sections:
            token_chunks = self._split_tokens(section_text)

            for token_ids in token_chunks:
                content = self.tokenizer.decode(
                    token_ids,
                    skip_special_tokens=True,
                    clean_up_tokenization_spaces=False,
                ).strip()

                if not content:
                    continue

                content_hash = hashlib.sha256(
                    content.encode("utf-8")
                ).hexdigest()

                identity = (
                    f"{path.name}|"
                    f"{heading_path}|"
                    f"{content_hash}|"
                    f"v{version}"
                )

                chunk_id = hashlib.sha256(
                    identity.encode("utf-8")
                ).hexdigest()

                chunks.append(
                    DocumentChunk(
                        chunk_id=chunk_id,
                        content=content,
                        source=path.name,
                        title=title,
                        heading_path=heading_path,
                        chunk_index=len(chunks),
                        token_count=len(token_ids),
                        content_hash=content_hash,
                    )
                )

        return chunks

    def process_directory(
        self,
        directory: str | Path,
        recursive: bool = True,
        version: int = 1,
    ) -> list[DocumentChunk]:
        if version < 1:
            raise ValueError("version must be at least 1.")

        root = Path(directory).resolve()

        if not root.is_dir():
            raise NotADirectoryError(f"Knowledge directory not found: {root}")

        pattern = "**/*.md" if recursive else "*.md"
        files = sorted(root.glob(pattern))

        all_chunks: list[DocumentChunk] = []

        for file_path in files:
            all_chunks.extend(
                self.process_file(file_path, version=version)
            )

        return all_chunks
