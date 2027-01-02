
"""PostgreSQL full-text lexical retrieval."""

from sqlalchemy import desc, func, select
from sqlalchemy.orm import Session

from app.db.models import KnowledgeChunk, KnowledgeDocument


def _retrieve(
    db: Session,
    search_query,
    limit: int,
) -> list[dict]:
    """Execute one PostgreSQL full-text retrieval query."""

    score = func.ts_rank_cd(
        KnowledgeChunk.search_vector,
        search_query,
    ).label("score")

    statement = (
        select(KnowledgeChunk, KnowledgeDocument, score)
        .join(
            KnowledgeDocument,
            KnowledgeChunk.document_id == KnowledgeDocument.document_id,
        )
        .where(
            KnowledgeChunk.search_vector.op("@@")(search_query),
            KnowledgeDocument.status == "active",
        )
        .order_by(desc(score))
        .limit(limit)
    )

    results = db.execute(statement).all()

    return [
        {
            "chunk_id": chunk.chunk_id,
            "content": chunk.content,
            "source": document.source,
            "title": document.title,
            "heading_path": chunk.heading_path,
            "chunk_index": chunk.chunk_index,
            "token_count": chunk.token_count,
            "score": float(relevance_score),
        }
        for chunk, document, relevance_score in results
    ]


def search_knowledge(
    db: Session,
    query: str,
    top_k: int = 10,
) -> list[dict]:
    """Retrieve relevant active chunks using strict and relaxed FTS."""

    if not query or not query.strip():
        return []

    if top_k < 1:
        raise ValueError("top_k must be greater than zero.")

    query = query.strip()

    # Pass 1: Preserve normal PostgreSQL web-search semantics.
    strict_query = func.websearch_to_tsquery("english", query)

    strict_results = _retrieve(
        db=db,
        search_query=strict_query,
        limit=top_k,
    )

    if len(strict_results) >= top_k:
        return strict_results

    # Pass 2: Relax matching from AND to OR.
    relaxed_query = func.websearch_to_tsquery(
        "english",
        " OR ".join(query.split()),
    )

    relaxed_results = _retrieve(
        db=db,
        search_query=relaxed_query,
        limit=top_k,
    )

    # Merge without duplicate chunks.
    merged = {
        result["chunk_id"]: result
        for result in strict_results
    }

    for result in relaxed_results:
        existing = merged.get(result["chunk_id"])

        if existing is None or result["score"] > existing["score"]:
            merged[result["chunk_id"]] = result

    return sorted(
        merged.values(),
        key=lambda result: result["score"],
        reverse=True,
    )[:top_k]
