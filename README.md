# Resume Matching API (Node.js + PostgreSQL + pgvector)

This project implements a simplified AI-powered **Resume Matching and Search API** using **Node.js (Express + TypeScript)**, **PostgreSQL**, and **pgvector** for semantic similarity search.

It demonstrates how to:
- Store candidate and job embeddings (vector representations)
- Perform semantic matching between candidates and jobs
- Use embeddings generated via **OpenAI API** (or mock embeddings in dev mode)
- Maintain structured résumé data for search and analytics

---

## 🏗️ Architecture Overview
[Client / Frontend]
|
v
[Node.js Express API]
├── /candidates → Add and store candidate résumé + embeddings
├── /jobs → Add job descriptions + embeddings
└── /search → Match candidates ↔ jobs using cosine similarity
|
v
[PostgreSQL + pgvector]
├── candidates table
├── jobs table
└── vector indexes for similarity search


Optionally, the same pattern can integrate with:
- Azure Blob Storage (for résumé files)
- Azure Document Intelligence (for structured résumé extraction)
- Azure Service Bus (for async processing)

---

## 🧩 Tech Stack

| Layer | Technology |
|-------|-------------|
| Runtime | Node.js (TypeScript) |
| Framework | Express.js |
| Database | PostgreSQL + pgvector |
| Embeddings | OpenAI API (`text-embedding-3-small` / mock mode) |
| Testing | Jest |
| Logging | Custom `logger.ts` utility |
| ORM | Raw SQL via `pg` client |


## ⚙️ Setup Instructions

### 1️⃣ Prerequisites
- Node.js ≥ 18  
- PostgreSQL ≥ 15  
- [pgvector extension](https://github.com/pgvector/pgvector)

Install `pgvector` in your DB:
```sql
CREATE EXTENSION IF NOT EXISTS vector;

2️⃣ Clone and install dependencies
git clone https://github.com/your-org/matchingAPI.git
cd matchingAPI
npm install

3️⃣ Configure environment variables

Create .env in project root:

PORT=4000
DATABASE_URL=postgresql://username:password@localhost:5432/matchingdb
OPENAI_API_KEY=your_openai_key_here
NODE_ENV=dev  # use 'prod' for real embeddings

4️⃣ Create database tables
CREATE TABLE candidates (
  id SERIAL PRIMARY KEY,
  name TEXT,
  skills TEXT,
  resume_text TEXT,
  embedding VECTOR(1536)
);

CREATE TABLE jobs (
  id SERIAL PRIMARY KEY,
  title TEXT,
  description TEXT,
  embedding VECTOR(1536)
);

CREATE INDEX candidates_embedding_idx
  ON candidates USING ivfflat (embedding vector_cosine_ops)
  WITH (lists = 100);

CREATE INDEX jobs_embedding_idx
  ON jobs USING ivfflat (embedding vector_cosine_ops)
  WITH (lists = 100);

🚀 Run the Project
Development mode
npm run dev


Starts the server with hot reload (ts-node-dev).

Build and run production
npm run build
npm start

🧪 Running Tests

Unit tests are written with Jest.

Run all tests:

npm test

🧰 API Endpoints
➕ Add Candidate

POST /candidates

{
  "name": "Alice",
  "skills": ["Node.js", "PostgreSQL", "Azure"],
  "resumeText": "Backend engineer with Azure and Node.js experience..."
}

➕ Add Job

POST /jobs

{
  "title": "Backend Engineer",
  "description": "Looking for a Node.js developer with PostgreSQL experience..."
}

🔍 Match Jobs to Candidates

POST /search/jobs

{
  "title": "Azure Cloud Developer",
  "description": "Seeking an engineer skilled in Node.js, Azure, and microservices"
}


Response:

[
  {
    "candidate": "Alice",
    "similarity": 0.89
  },
  {
    "candidate": "Bob",
    "similarity": 0.77
  }
]

🧱 Environment Modes
Mode	Behavior
NODE_ENV=prod	Uses real OpenAI embeddings
NODE_ENV=dev	Uses mock random embeddings for local development
🧾 License

MIT © 2025 Your Name / Organization

💡 Future Enhancements

Integrate Azure Blob Storage + Document Intelligence for résumé parsing

Add worker queue (Service Bus or RabbitMQ) for async embedding generation

Include CSV export service for analytics

Add job–candidate caching and pagination

🏁 Quick Start Recap
# Install dependencies
npm install

# Configure .env
cp .env.example .env

# Setup database & enable pgvector
psql -d matchingdb -f schema.sql

# Run app
npm run dev

