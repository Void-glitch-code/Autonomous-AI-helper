
"""Transactional ingestion of versioned Markdown knowledge documents."""

import hashlib
from pathlib import Path

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.db.models import KnowledgeChunk, KnowledgeDocument
from app.rag.document_processor import MarkdownDocumentProcessor


def _sha256(content: bytes) -> str:
    return hashlib.sha256(content).hexdigest()


def _document_id(source: str, version: int, content_hash: str) -> str:
    identity = f"{source}|v{version}|{content_hash}"
    return hashlib.sha256(identity.encode("utf-8")).hexdigest()


def ingest_file(
    db: Session,
    file_path: str | Path,
    domain: str,
    processor: MarkdownDocumentProcessor,
) -> dict:
    """Ingest one Markdown file as a new immutable document version.

    The caller must provide a fresh SQLAlchemy session with no active
    transaction. This function owns the transaction and commits on success.
    """

    path = Path(file_path).resolve()

    if not path.is_file():
        raise FileNotFoundError(f"Document not found: {path}")

    if path.suffix.lower() != ".md":
        raise ValueError(f"Unsupported document format: {path.suffix}")

    if not domain or not domain.strip():
        raise ValueError("A non-empty document domain is required.")

    raw_content = path.read_bytes()
    file_hash = _sha256(raw_content)
    source = path.name

    try:
        with db.begin():
            latest_document = db.execute(
                select(KnowledgeDocument)
                .where(KnowledgeDocument.source == source)
                .order_by(KnowledgeDocument.version.desc())
                .limit(1)
                .with_for_update()
            ).scalar_one_or_none()

            if (
                latest_document is not None
                and latest_document.content_hash == file_hash
                and latest_document.status == "active"
            ):
                return {
                    "status": "skipped",
                    "source": source,
                    "version": latest_document.version,
                    "chunks": 0,
                    "reason": "Document content is unchanged.",
                }

            version = (
                latest_document.version + 1
                if latest_document is not None
                else 1
            )

            chunks = processor.process_file(
                path,
                version=version,
            )

            if latest_document is not None:
                latest_document.status = "archived"

            document = KnowledgeDocument(
                document_id=_document_id(source, version, file_hash),
                source=source,
                title=path.stem,
                domain=domain.strip(),
                version=version,
                content_hash=file_hash,
                status="active",
            )

            db.add(document)
            db.flush()

            db.add_all(
                [
                    KnowledgeChunk(
                        chunk_id=chunk.chunk_id,
                        document_id=document.document_id,
                        content=chunk.content,
                        heading_path=list(chunk.heading_path),
                        chunk_index=chunk.chunk_index,
                        token_count=chunk.token_count,
                        content_hash=chunk.content_hash,
                    )
                    for chunk in chunks
                ]
            )

        return {
            "status": "ingested",
            "source": source,
            "version": version,
            "chunks": len(chunks),
            "content_hash": file_hash,
        }

    except Exception:
        db.rollback()
        raise
