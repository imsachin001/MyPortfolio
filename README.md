# Sachin Jangid | Portfolio

Personal portfolio for Sachin Jangid, a Computer Science undergraduate at IIIT Trichy building full-stack AI applications, backend systems, and scalable software with a focus on system design and performance.

The portfolio presents three featured engineering case studies centered on AI pipelines, semantic retrieval, asynchronous processing, caching, and database optimization.

## Featured Projects

### Medical Knowledge RAG Chatbot

A full-stack medical reference chatbot that processes Gale Encyclopedia of Medicine content into chunks, generates semantic embeddings with Hugging Face Sentence Transformers, and uses Pinecone retrieval to ground LLM answers. Includes Google OAuth 2.0 authentication, with the frontend and backend deployed separately.

- [Live Demo](https://doctalkai.vercel.app/)
- [GitHub Repository](https://github.com/imsachin001/MedicalAssistant)

### AI-Integrated Resume Analyzer

An AI-powered resume analysis platform using BullMQ, Redis-backed workers, Gemini, and MongoDB to provide ATS scores, skill gaps, and actionable recommendations. Asynchronous processing reduced perceived API latency from up to 80 seconds to approximately 1.2 seconds, while Redis cache hits return in approximately 2ms.

- [Live Demo](https://cvlyze-app.vercel.app/)
- [GitHub Repository](https://github.com/imsachin001/ResumeAnalyser)

### ChronoSync | AI Task Scheduler

An AI-assisted task scheduler combining a deterministic priority engine with Gemini contextual enhancement, BullMQ workers, Redis, and optimized MongoDB queries. Five strategic indexes reduced query latency from 107ms to 47ms and documents examined from 100,000 to 20,000.

- [Live Demo](https://deployed-chronosync.vercel.app/)
- [GitHub Repository](https://github.com/imsachin001/ChronoSync)

## Technology Focus

- **Frontend:** React, TypeScript, HTML/CSS
- **Backend:** Node.js, Express.js, REST APIs
- **AI:** Gemini API, LLM integration
- **Distributed systems:** BullMQ, job queues, background workers, Redis, caching, asynchronous processing
- **Databases:** MongoDB, MySQL
- **DevOps:** Docker, Git, GitHub, Vercel, Render

## Structure

- `client` - Vite React and TypeScript portfolio application
- `server` - Express and TypeScript server with MongoDB connection plumbing

## Setup

1. Install dependencies at the workspace root:

	```bash
	npm install
	```

2. Copy `.env.example` to `.env` and update the values required by the server.
3. Start the client and server together:

	```bash
	npm run dev
	```

## Scripts

- `npm run dev` - run client and server together
- `npm run build` - build both apps
- `npm run check` - type-check both apps
