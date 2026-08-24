# ThoughtMap

ThoughtMap is a personal, voice-first AI application that turns unstructured thoughts into an organized visual graph.

The core idea is simple:

> **Talk naturally. Let the software organize the thinking.**

Instead of manually writing, categorizing, and connecting notes, the user records a brain dump. ThoughtMap transcribes the recording, extracts meaningful thoughts into structured data, and displays those thoughts as an interactive graph.

This project is intentionally being built as a small personal project and as a way to learn practical AI application engineering.

---

## MVP

The first version has one primary workflow:

**Voice → Transcript → Structured Thoughts → Visual Graph**

```text
User speaks
    ↓
Audio recording
    ↓
Speech-to-text
    ↓
Raw transcript
    ↓
LLM thought extraction
    ↓
Validated JSON
    ↓
Graph nodes
    ↓
Interactive ThoughtMap
```

The MVP should answer one question:

> Is talking for a minute and receiving an organized visual representation of my thoughts genuinely useful?

If the answer is yes, more sophisticated memory and relationship discovery can be added later.

---

## Goals

ThoughtMap should:

* Make capturing thoughts nearly effortless.
* Allow the user to speak naturally instead of organizing thoughts before recording them.
* Identify individual thoughts within messy speech.
* Categorize thoughts into useful areas.
* Preserve the original context behind extracted thoughts.
* Display thoughts visually as an interactive graph.
* Eventually recognize relationships between thoughts recorded at different times.
* Run locally wherever practical.
* Use existing pretrained/open-source AI models rather than training custom models.

---

## Non-Goals for V1

The initial MVP will **not** attempt to be:

* A therapist or mental-health application.
* An AI coach.
* A full task-management system.
* A calendar.
* A general-purpose note-taking platform.
* A social or collaborative application.
* A native mobile application.
* A cloud-hosted SaaS product.
* A perfect representation of the user's psychology.
* A fully persistent longitudinal knowledge graph.

These may be explored later only if the core product proves useful.

---

# Proposed Architecture

```text
┌─────────────────────┐
│       React UI      │
│                     │
│  Record / Graph UI  │
└──────────┬──────────┘
           │
           │ HTTP
           ↓
┌─────────────────────┐
│       FastAPI       │
│       Backend       │
└──────────┬──────────┘
           │
           ├─────────────────────┐
           │                     │
           ↓                     ↓
┌──────────────────┐    ┌──────────────────┐
│ faster-whisper   │    │ Local LLM        │
│                  │    │ Ollama           │
│ Audio → Text     │    │ Text → Thoughts  │
└──────────────────┘    └──────────────────┘
                                │
                                ↓
                       ┌──────────────────┐
                       │ Pydantic Schema  │
                       │                  │
                       │ Validated JSON   │
                       └────────┬─────────┘
                                │
                                ↓
                       ┌──────────────────┐
                       │   React Flow     │
                       │                  │
                       │ Thought Graph    │
                       └──────────────────┘
```

---

# Technology Stack

## Frontend

* React
* TypeScript
* Vite
* React Flow

The frontend handles:

* Audio recording
* Application state
* Graph rendering
* Graph interaction
* Editing thoughts
* Displaying processing/error states

---

## Backend

* Python
* FastAPI
* Pydantic

The backend handles:

* Audio processing
* Speech transcription
* AI model communication
* Structured-output validation
* Thought extraction
* Future embedding generation
* Future relationship reasoning
* Persistence

---

## AI

### Speech-to-Text

**faster-whisper**

Responsibilities:

```text
Audio
  ↓
Speech recognition
  ↓
Transcript
```

---

### Language Model

Initial local inference will use **Ollama** with an instruction-following open model.

The exact model may change as different models are evaluated.

Responsibilities include:

```text
Transcript
    ↓
Thought extraction
    ↓
Classification
    ↓
Structured JSON
```

Later versions may also use the LLM for relationship reasoning.

---

### Embeddings

Future versions will use **Sentence Transformers** or a similar embedding model.

Responsibilities:

```text
Thought
   ↓
Embedding model
   ↓
Vector representation
   ↓
Semantic similarity search
```

Embeddings will help answer:

> Which existing thoughts might be related to this new thought?

They will generate candidates rather than determine the final meaning of a relationship.

---

# Data Model

The exact schema will evolve during development.

An initial `Thought` might resemble:

```json
{
  "id": "uuid",
  "label": "Find another job",
  "description": "Look for a higher-paying software engineering position",
  "type": "goal",
  "categories": [
    "career",
    "money"
  ],
  "tags": [
    "job-search"
  ],
  "source_text": "I think I should probably find another job because..."
}
```

Possible thought types include:

```text
idea
goal
task
concern
question
observation
decision
```

Initial categories may include:

```text
career
money
health
relationships
projects
learning
personal
```

Categories provide relatively stable organization.

Tags are free-form and can capture more specific concepts.

---

# Relationships

A later version of ThoughtMap will attempt to identify meaningful relationships between thoughts.

Example:

```text
[Income feels insufficient]
            │
         motivates
            ↓
     [Find another job]
```

Another:

```text
[Working long hours]
            │
     interferes with
            ↓
    [Regular exercise]
```

Potential relationship types include:

```text
related_to
supports
contradicts
motivates
enables
requires
interferes_with
contributes_to
alternative_to
```

Relationship inference will deliberately be separated from semantic similarity.

Embeddings answer:

> What thoughts might be related?

The LLM answers:

> How might these thoughts be related?

Application logic decides whether the proposed relationship should actually be stored.

---

# Future Candidate Retrieval

Once ThoughtMap contains historical data, a new thought should not be compared against every previous thought using an LLM.

Instead, several inexpensive retrieval strategies will generate a candidate pool.

```text
                  New Thought
                       │
          ┌────────────┼────────────┐
          ↓            ↓            ↓
     Embeddings    Categories     Recent
          │            │            │
          └────────────┼────────────┘
                       ↓
                Candidate Pool
                       ↓
                Rank + Deduplicate
                       ↓
                  Top Candidates
                       ↓
                LLM Reasoning
                       ↓
                 Relationships
```

Additional candidate sources may eventually include:

* Shared tags
* Shared entities
* Existing graph neighbors
* Historical relationships

---

# Longitudinal Memory

Longitudinal memory is intentionally **not part of the first MVP**.

Eventually, ThoughtMap should maintain an evolving representation of thoughts across sessions.

For example:

```text
August

"I've been working constantly."

          ↓

Stored Thought

          ↓

October

"I haven't exercised in two months."

          ↓

Candidate Retrieval

          ↓

Relationship Reasoning

          ↓

[Working excessively]
          │
   interferes with
          ↓
[Regular exercise]
```

The difficult engineering problem is determining whether a new thought should:

```text
CREATE
UPDATE
MERGE
LINK
KEEP SEPARATE
```

from existing thoughts.

The AI should propose these operations.

Application code should decide whether and how those operations modify the stored graph.

---

# Persistence

The MVP will initially use **SQLite**.

Initial persisted objects may include:

```text
Session
Transcript
Thought
Relationship
```

A graph database such as Neo4j may be introduced later when persistent cross-session relationships become useful.

This avoids introducing graph-database complexity before the Thought and Relationship models are understood.

---

# Project Structure

Proposed repository structure:

```text
thoughtmap/
│
├── frontend/
│
├── backend/
│   └── app/
│       ├── api/
│       ├── models/
│       ├── services/
│       ├── repositories/
│       └── ai/
│
├── infra/
│
├── docs/
│
├── test-data/
│
├── docker-compose.yml
│
└── README.md
```

---

# Development Roadmap

## Phase 1 — Application Foundation

Build:

* React frontend
* FastAPI backend
* Frontend/backend communication
* Basic React Flow graph

---

## Phase 2 — Voice → Transcript

Build:

```text
Microphone
    ↓
Audio
    ↓
FastAPI
    ↓
faster-whisper
    ↓
Transcript
```

---

## Phase 3 — Transcript → Structured Thoughts

Build:

```text
Transcript
    ↓
Local LLM
    ↓
Structured output
    ↓
Pydantic validation
    ↓
Thought[]
```

---

## Phase 4 — Talk → Graph

Connect the complete initial pipeline:

```text
VOICE
  ↓
WHISPER
  ↓
TRANSCRIPT
  ↓
LLM
  ↓
THOUGHT JSON
  ↓
REACT FLOW
  ↓
THOUGHTMAP
```

This represents the first meaningful MVP.

Development should pause here long enough to determine whether the application is genuinely useful.

---

## Phase 5 — Persistence

Add:

* SQLite
* Saved sessions
* Session history
* Thought editing
* Thought deletion

---

## Phase 6 — Semantic Retrieval

Add:

* Embeddings
* Semantic similarity
* Recent-thought retrieval
* Category retrieval
* Candidate pooling
* Candidate ranking

---

## Phase 7 — Relationship Reasoning

Add:

```text
Candidate Thoughts
       ↓
LLM Reasoning
       ↓
Relationship Proposal
       ↓
Validation
       ↓
Graph Edge
```

---

## Phase 8 — Longitudinal Graph Memory

Explore:

* Neo4j
* Cross-session graph relationships
* Graph-neighbor retrieval
* Duplicate detection
* Node merging
* Historical relationship discovery

---

# Development Philosophy

ThoughtMap is intentionally an experiment.

The goal is **not** to build the most sophisticated AI architecture possible.

The goal is to build the smallest system that produces a useful experience.

The development rule is:

> **Earn complexity.**

Do not add embeddings until simple thought extraction works.

Do not add relationship reasoning until the graph is useful.

Do not add Neo4j until persistence is useful.

Do not build sophisticated longitudinal memory until ThoughtMap is something worth remembering.

The first important milestone remains extremely simple:

> **Press a button, talk for a minute, and receive a surprisingly useful map of what was just said.**
