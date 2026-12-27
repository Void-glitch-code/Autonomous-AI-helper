"""Pathway Agent entry point. Run: streamlit run app.py"""
import json
import streamlit as st
from orchestrator import activity_tab
from extras import market_tab, review_tab
from memory import load_state, save_state
from theme import header
from ui import assessment_tab, coach_tab_view, interview_tab, roadmap_tab


st.set_page_config(page_title="Pathway Agent", page_icon="🧭", layout="wide")
s = st.session_state
for key, value in {"quiz": None, "assessment": None, "stages": [], "profile": {},
                   "messages": []}.items():
    s.setdefault(key, value)

with st.sidebar:
    st.text_input("Your name (for memory)", key="learner")
    if st.button("Resume last session") and not load_state():
        st.warning("Nothing saved under that name.")
    st.header("Setup")
    api_key = st.text_input("Groq API key", type="password", key="api_key")
    st.selectbox("Model", ["openai/gpt-oss-120b", "openai/gpt-oss-20b"], key="model")
    saved = st.file_uploader("Load saved progress", type="json")
    if saved and st.button("Restore"):
        data = json.load(saved)
        for key in ("profile", "assessment", "stages"):
            s[key] = data[key]
        s.messages, s.iv, s.pending = [], None, None
    if st.button("Start over"):
        s.clear()
        st.rerun()

header()
if not api_key:
    st.info("Enter your Groq API key in the sidebar to begin.")
    st.stop()
assess_tab, plan_tab, coach_tab, iv_tab, repo_tab, job_tab, log_tab = st.tabs(
    ["Assessment", "Roadmap", "Coach", "Interview prep", "Project review", "Job market", "Agent activity"])
try:
    with assess_tab:
        assessment_tab()
    with coach_tab:
        coach_tab_view()
    with iv_tab:
        if s.profile:
            interview_tab()
        else:
            st.info("Complete the assessment setup first.")
    with repo_tab:
        review_tab()
    with job_tab:
        market_tab()
    # Rendered last so tool changes show immediately.
    with plan_tab:
        roadmap_tab()
    with log_tab:
        activity_tab()
    if s.stages:
        save_state()
except Exception as e:
    st.error(f"That step failed: {e}. Please try again.")
