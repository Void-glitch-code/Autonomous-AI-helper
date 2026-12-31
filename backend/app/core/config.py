
"""Central backend configuration."""

import os
from functools import lru_cache
from pathlib import Path

from dotenv import load_dotenv
from groq import Groq


BACKEND_DIR = Path(__file__).resolve().parents[2]

# Load backend/.env without overriding environment variables.
load_dotenv(BACKEND_DIR / ".env")

GROQ_MODEL = os.getenv(
    "GROQ_MODEL",
    os.getenv("PATHWAY_GROQ_MODEL", "openai/gpt-oss-20b"),
)


@lru_cache(maxsize=1)
def get_groq_client() -> Groq:
    api_key = os.getenv("GROQ_API_KEY")

    if not api_key:
        raise RuntimeError(
            "GROQ_API_KEY is not configured. Add it to backend/.env."
        )

    return Groq(api_key=api_key, max_retries=2)
