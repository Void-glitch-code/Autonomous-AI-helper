"""Curated, stable learning resources matched to roadmap stage topics.

The catalog intentionally prefers official documentation and reputable free courses.
It does not scrape or claim to verify live course availability at request time.
"""
from __future__ import annotations

from urllib.parse import quote_plus

CATALOG = [
    {"id":"python-docs","title":"Python Tutorial","provider":"Python.org","kind":"Documentation","level":"Beginner–Intermediate","tags":["python","programming","fundamentals","oop"],"url":"https://docs.python.org/3/tutorial/","free":True},
    {"id":"python-mooc","title":"Python Programming MOOC","provider":"University of Helsinki","kind":"Course","level":"Beginner–Intermediate","tags":["python","programming","fundamentals","oop"],"url":"https://programming-26.mooc.fi/","free":True},
    {"id":"mit-algorithms","title":"Introduction to Algorithms","provider":"MIT OpenCourseWare","kind":"Course","level":"Intermediate–Advanced","tags":["dsa","algorithms","data structures","complexity"],"url":"https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/","free":True},
    {"id":"numpy-learn","title":"NumPy Learn","provider":"NumPy","kind":"Documentation","level":"Beginner–Intermediate","tags":["numpy","linear algebra","numerical computing","arrays"],"url":"https://numpy.org/learn/","free":True},
    {"id":"pandas-getting-started","title":"Getting started tutorials","provider":"pandas","kind":"Documentation","level":"Beginner","tags":["pandas","data analysis","data wrangling","data science"],"url":"https://pandas.pydata.org/docs/getting_started/intro_tutorials/","free":True},
    {"id":"kaggle-python","title":"Python Course","provider":"Kaggle Learn","kind":"Interactive course","level":"Beginner","tags":["python","programming","fundamentals"],"url":"https://www.kaggle.com/learn/python","free":True},
    {"id":"google-mlcc","title":"Machine Learning Crash Course","provider":"Google for Developers","kind":"Course","level":"Beginner–Intermediate","tags":["machine learning","ml","regression","classification","model evaluation","feature engineering"],"url":"https://developers.google.com/machine-learning/crash-course","free":True},
    {"id":"sklearn-mooc","title":"Machine Learning in Python","provider":"Inria / scikit-learn","kind":"Course","level":"Intermediate","tags":["machine learning","ml","scikit-learn","model selection","model evaluation"],"url":"https://inria.github.io/scikit-learn-mooc/","free":True},
    {"id":"statquest","title":"StatQuest","provider":"StatQuest","kind":"Video lessons","level":"Beginner–Advanced","tags":["machine learning","ml","statistics","deep learning","neural networks","transformers"],"url":"https://www.youtube.com/@statquest","free":True},
    {"id":"pytorch-tutorials","title":"PyTorch Tutorials","provider":"PyTorch","kind":"Documentation + tutorials","level":"Beginner–Advanced","tags":["pytorch","deep learning","neural networks","computer vision","training"],"url":"https://pytorch.org/tutorials/","free":True},
    {"id":"d2l","title":"Dive into Deep Learning","provider":"D2L.ai","kind":"Interactive textbook","level":"Intermediate–Advanced","tags":["deep learning","neural networks","cnn","rnn","transformers","optimization"],"url":"https://d2l.ai/","free":True},
    {"id":"huggingface-course","title":"Hugging Face Course","provider":"Hugging Face","kind":"Course","level":"Intermediate","tags":["transformers","llm","nlp","hugging face","fine tuning","tokenization"],"url":"https://huggingface.co/learn/nlp-course/chapter1/1","free":True},
    {"id":"fullstackdl","title":"Full Stack Deep Learning","provider":"FSDL","kind":"Course","level":"Intermediate–Advanced","tags":["mlops","deployment","production ml","evaluation","llm applications"],"url":"https://fullstackdeeplearning.com/","free":True},
    {"id":"fastai","title":"Practical Deep Learning for Coders","provider":"fast.ai","kind":"Course","level":"Intermediate","tags":["deep learning","pytorch","computer vision","nlp"],"url":"https://course.fast.ai/","free":True},
    {"id":"hf-agents","title":"Agents Course","provider":"Hugging Face","kind":"Course","level":"Intermediate","tags":["agents","agentic ai","langgraph","tool use","llm applications"],"url":"https://huggingface.co/learn/agents-course/unit0/introduction","free":True},
    {"id":"langgraph-docs","title":"LangGraph Documentation","provider":"LangChain","kind":"Documentation","level":"Intermediate–Advanced","tags":["langgraph","agents","agentic ai","state graphs","tool use"],"url":"https://docs.langchain.com/oss/python/langgraph/overview","free":True},
    {"id":"faiss-docs","title":"FAISS Documentation","provider":"Meta AI","kind":"Documentation","level":"Intermediate–Advanced","tags":["faiss","vector search","embeddings","retrieval","rag"],"url":"https://faiss.ai/","free":True},
    {"id":"llm-course","title":"LLM Course","provider":"Hugging Face","kind":"Course","level":"Intermediate","tags":["llm","nlp","transformers","tokenization","fine tuning"],"url":"https://huggingface.co/learn/llm-course/chapter1/1","free":True},
    {"id":"neetcode","title":"NeetCode Roadmap","provider":"NeetCode","kind":"Practice roadmap","level":"Beginner–Advanced","tags":["dsa","algorithms","data structures","coding interview"],"url":"https://neetcode.io/roadmap","free":True},
]


def recommend_resources(stage: dict, limit: int = 5) -> list[dict]:
    """Return ranked catalog matches, plus targeted search links if needed."""
    text = " ".join([str(stage.get("title", "")), *map(str, stage.get("topics", [])), str(stage.get("why", ""))]).lower()
    ranked = []
    for item in CATALOG:
        score = sum(2 if tag in text else 0 for tag in item["tags"])
        if score:
            ranked.append((score, item))
    ranked.sort(key=lambda pair: (-pair[0], pair[1]["title"]))
    chosen = [dict(item) for _, item in ranked[:limit]]
    if not chosen:
        query = quote_plus(f"{stage.get('title', 'learning')} {' '.join(stage.get('topics', [])[:3])} free course")
        chosen = [{"id":"curated-search","title":"Find a focused free course","provider":"Curated search","kind":"Resource search","level":"Varies","tags":[],"url":f"https://www.google.com/search?q={query}","free":True}]
    return chosen


def resources_for_stages(stages: list[dict]) -> list[dict]:
    result = []
    for stage in stages:
        item = dict(stage)
        item["resources"] = recommend_resources(stage)
        result.append(item)
    return result
