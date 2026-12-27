"""Groq access: one cached client, plain and structured calls."""
import streamlit as st
from groq import Groq


@st.cache_resource(max_entries=10)
def get_client(api_key):
    return Groq(api_key=api_key, max_retries=5)  # waits out rate limits


def llm(messages, **kwargs):
    client = get_client(st.session_state.api_key)
    return client.chat.completions.create(
        model=st.session_state.model, messages=messages,
        reasoning_effort="low", **kwargs).choices[0].message


def ask(prompt, schema):
    fmt = {"type": "json_schema", "json_schema": {
        "name": schema.__name__, "strict": True, "schema": schema.model_json_schema()}}
    msg = llm([{"role": "user", "content": prompt}], response_format=fmt)
    return schema.model_validate_json(msg.content)
