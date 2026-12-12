---
title: "Semantic Platform"
excerpt: "An ontology-agnostic knowledge graph engine: drop in any .ttl ontology and the whole pipeline reconfigures itself."
image: "/images/portfolio/semantic-platform/ontology.svg"
collection: portfolio
tags: [AI, Data, Knowledge Graphs, Infrastructure]
rank: 3
date: 2026-05-18
---

Most knowledge-graph projects hardcode their domain, such as "Company," "Employee" or "Invoice." Semantic Platform hardcodes nothing. **Drop in any `.ttl` ontology file** and the ingestion prompts, validation rules, graph schema and agent context all regenerate from it.

---

<img src='/images/portfolio/semantic-platform/ontology.svg' width='100%' align='center' alt='Class graph of the Apple Inc. example ontology'>

*The Apple Inc. example ontology, rendered straight from its `.ttl` file. Swapping this file is all it takes to point the platform at a new domain.*

---

## Architecture

```
Raw data (CSV / docs / APIs)
   → LLM extraction, prompted from the live ontology
   → entity resolution (Jaccard / Splink)
   → semantic core: GraphDB with RDF/OWL, SHACL validation and provenance
   → SPARQL projection into a Neo4j property graph, plus a Qdrant vector store
   → GraphRAG and coding-agent interface (FastAPI)
```

* **Ontology-driven extraction**: the LLM prompts are built from the ontology's classes and properties.
* **Validation**: SHACL shapes reject malformed facts before they enter the graph, and every fact keeps its provenance.
* **Two query surfaces**: precise graph traversal in Neo4j and semantic similarity in Qdrant, combined for GraphRAG.
* **Agent-ready**: Claude Code, Codex or Gemini CLI can query the graph as their working context.

The whole data layer runs locally with Docker Compose. It grew out of the ideas behind [KNOWLEDGE](/projects/knowledge/).
