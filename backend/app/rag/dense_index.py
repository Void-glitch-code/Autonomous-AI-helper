
from __future__ import annotations

import json
import os
import tempfile
from pathlib import Path
from typing import Any

import faiss
import numpy as np
from sentence_transformers import SentenceTransformer

from app.rag.document_processor import DocumentChunk


DEFAULT_EMBEDDING_MODEL = "sentence-transformers/all-MiniLM-L6-v2"
INDEX_VERSION = 1


class DenseVectorIndex:
    def __init__(
        self,
        model_name: str = DEFAULT_EMBEDDING_MODEL,
        batch_size: int = 32,
    ) -> None:
        if batch_size <= 0:
            raise ValueError("batch_size must be greater than zero.")

        self.model_name = model_name
        self.batch_size = batch_size

        self.model = SentenceTransformer(model_name)
        self.dimension = self.model.get_embedding_dimension()

        if not self.dimension:
            raise RuntimeError("Could not determine embedding dimension.")

        self.index: faiss.Index | None = None
        self.chunks: list[dict[str, Any]] = []

    def build(self, chunks: list[DocumentChunk]) -> None:
        """Generate normalized embeddings and build a FAISS index."""

        if not chunks:
            raise ValueError("Cannot build an index from zero chunks.")

        contents = [chunk.content for chunk in chunks]

        embeddings = self.model.encode(
            contents,
            batch_size=self.batch_size,
            show_progress_bar=True,
            convert_to_numpy=True,
            normalize_embeddings=True,
        )

        embeddings = np.asarray(embeddings, dtype=np.float32)

        if embeddings.ndim != 2:
            raise ValueError("Expected a two-dimensional embedding matrix.")

        if embeddings.shape != (len(chunks), self.dimension):
            raise ValueError(
                f"Unexpected embedding shape: {embeddings.shape}"
            )

        if not np.isfinite(embeddings).all():
            raise ValueError("Embeddings contain invalid numeric values.")

        self.index = faiss.IndexFlatIP(self.dimension)
        self.index.add(embeddings)

        self.chunks = [chunk.to_dict() for chunk in chunks]

    def save(self, directory: str | Path) -> None:
        """Persist the FAISS index and its aligned chunk metadata."""

        if self.index is None:
            raise RuntimeError("Build or load an index before saving.")

        if self.index.ntotal != len(self.chunks):
            raise RuntimeError("Index and metadata counts do not match.")

        target = Path(directory).resolve()
        target.mkdir(parents=True, exist_ok=True)

        index_path = target / "dense.faiss"
        metadata_path = target / "chunks.json"
        manifest_path = target / "manifest.json"

        manifest = {
            "index_version": INDEX_VERSION,
            "embedding_model": self.model_name,
            "dimension": self.dimension,
            "chunk_count": len(self.chunks),
            "index_type": "IndexFlatIP",
            "normalized_embeddings": True,
        }

        self._atomic_write(
            index_path,
            lambda path: faiss.write_index(self.index, str(path)),
        )

        self._atomic_json_write(metadata_path, self.chunks)
        self._atomic_json_write(manifest_path, manifest)

    def load(self, directory: str | Path) -> None:
        """Load a persisted index and validate its metadata."""

        target = Path(directory).resolve()

        index_path = target / "dense.faiss"
        metadata_path = target / "chunks.json"
        manifest_path = target / "manifest.json"

        for path in (index_path, metadata_path, manifest_path):
            if not path.is_file():
                raise FileNotFoundError(f"Index artifact missing: {path}")

        with manifest_path.open("r", encoding="utf-8") as file:
            manifest = json.load(file)

        if manifest.get("index_version") != INDEX_VERSION:
            raise ValueError("Unsupported dense index version.")

        if manifest.get("embedding_model") != self.model_name:
            raise ValueError(
                "Embedding model mismatch. Rebuild the index "
                "with the configured embedding model."
            )

        loaded_index = faiss.read_index(str(index_path))

        with metadata_path.open("r", encoding="utf-8") as file:
            loaded_chunks = json.load(file)
        
        if not loaded_chunks:
            raise ValueError("loaded dense index contains no chunks.")
        
        if loaded_index.ntotal == 0:
            raise ValueError("Loaded FAISS index contains no vectors.")    

        if loaded_index.d != self.dimension:
            raise ValueError("Loaded index dimension does not match model.")

        if loaded_index.ntotal != len(loaded_chunks):
            raise ValueError("Loaded index and metadata counts do not match.")

        if manifest.get("chunk_count") != len(loaded_chunks):
            raise ValueError("Manifest chunk count does not match metadata.")

        self.index = loaded_index
        self.chunks = loaded_chunks

    def search(
        self,
        query: str,
        top_k: int = 5,
    ) -> list[dict[str, Any]]:
        """Retrieve the most semantically similar chunks."""

        if self.index is None:
            raise RuntimeError("Build or load an index before searching.")

        if not query.strip():
            raise ValueError("Query cannot be empty.")

        if top_k <= 0:
            raise ValueError("top_k must be greater than zero.")

        query_embedding = self.model.encode(
            [query],
            convert_to_numpy=True,
            normalize_embeddings=True,
        )

        query_embedding = np.asarray(
            query_embedding,
            dtype=np.float32,
        )

        scores, positions = self.index.search(
            query_embedding,
            min(top_k, self.index.ntotal),
        )

        results = []

        for score, position in zip(scores[0], positions[0]):
            if position < 0:
                continue

            result = dict(self.chunks[int(position)])
            result["score"] = float(score)
            results.append(result)

        return results

    @staticmethod
    def _atomic_write(
        target: Path,
        writer: Any,
    ) -> None:
        fd, temporary_name = tempfile.mkstemp(
            dir=target.parent,
            suffix=".tmp",
        )
        os.close(fd)

        temporary_path = Path(temporary_name)

        try:
            writer(temporary_path)
            temporary_path.replace(target)
        finally:
            temporary_path.unlink(missing_ok=True)

    @staticmethod
    def _atomic_json_write(
        target: Path,
        data: Any,
    ) -> None:
        def writer(path: Path) -> None:
            with path.open("w", encoding="utf-8") as file:
                json.dump(
                    data,
                    file,
                    ensure_ascii=False,
                    indent=2,
                )

        DenseVectorIndex._atomic_write(target, writer)
