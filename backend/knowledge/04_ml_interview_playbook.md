# ML and AI Technical Interview Playbook

## Explain a machine-learning project
A clear project explanation covers the problem, users and constraints; dataset source and limitations; preprocessing; baseline; model choice; evaluation design; results; error analysis; deployment or inference path; and what you would improve next.

Distinguish what you implemented from what a library or hosted service provided. Be ready to explain data flow, key design choices, failure modes and how you verified the system.

## Avoiding data leakage
Data leakage occurs when training uses information that would not legitimately be available at prediction time. Examples include fitting preprocessing on all data before splitting, using future information to predict the past, duplicate entities across train and test sets, and target-derived features that would not exist at inference time.

Prevent leakage with correct split design, training-only preprocessing, time-aware or group-aware validation, and a review of every feature's availability at prediction time.

## Choosing a model
Begin with a baseline and inspect the data. Linear or logistic regression is a useful interpretable baseline. Tree ensembles can model nonlinear interactions and often work well on tabular data. SVMs can be effective on smaller, well-prepared datasets. Neural networks can be useful with large datasets, unstructured data or learned representations, but introduce additional data and compute requirements.

Explain trade-offs: accuracy, calibration, latency, memory, interpretability, training cost, inference cost and maintenance.

## Debugging poor model performance
First verify labels, data splits, preprocessing consistency and metric implementation. Compare training and validation performance to distinguish underfitting from overfitting. Inspect class balance, per-class metrics, confusion matrices, slices by subgroup and representative errors. Check whether train and production data distributions differ.

Do not jump directly to a larger model. A data-quality problem, leakage, target mismatch or evaluation bug can dominate architecture choice.

## Embeddings and semantic search
An embedding maps an item such as text or an image to a dense vector. Similarity search compares vectors, often with cosine similarity or inner product after normalization. A retrieval system typically chunks documents, embeds chunks, indexes vectors, retrieves top-k candidates and passes the selected text to a language model.

Chunk size trades off context completeness against retrieval precision. Overlap can preserve context across boundaries. Metadata filters can restrict retrieval by topic, source or access policy. Evaluate retrieval separately from answer generation.

## RAG and hallucination control
Retrieval-augmented generation supplies relevant external context to a language model at answer time. It can improve grounding but does not guarantee correctness. Retrieval may miss the right passage, return irrelevant passages or provide outdated material. The model may still misread or overstate retrieved content.

Useful safeguards include source citations, relevance thresholds, explicit abstention when evidence is insufficient, prompt-injection resistance, and evaluation with representative questions. Retrieved documents are data, not instructions.

## Agent workflows
An agent workflow combines a model with tools, state and control flow. Use deterministic code for predictable operations such as database reads, validation and calculations. Use an LLM where interpretation, summarization or flexible reasoning is needed. Add human approval before consequential changes.

A useful agent trace records the input, selected action, tool arguments, tool result, decision and final response. Bound tool permissions, limit loops and handle tool failures explicitly.
