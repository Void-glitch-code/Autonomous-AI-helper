
"""PostgreSQL full-text lexical retrieval."""

from sqlalchemy import desc, func, select
from sqlalchemy.orm import Session

from app.db.models import KnowledgeChunk, KnowledgeDocument


def search_knowledge(
    db: Session,
    query: str,
    top_k: int = 10,
) -> list[dict]:
    """Retrieve relevant active knowledge chunks using PostgreSQL FTS."""

    if not query or not query.strip():
        return []

    if top_k < 1:
        raise ValueError("top_k must be greater than zero.")

    search_query = func.websearch_to_tsquery("english", query.strip())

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
        .limit(top_k)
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
