# BullMQ Simple Example

A simple Node.js project demonstrating how to use BullMQ for job queue management.

## Prerequisites

- Node.js (v14 or higher)
- Redis server running locally (default: localhost:6379)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Make sure Redis is running:
```bash
# On macOS with Homebrew
brew services start redis

# Or using Docker
docker run -d -p 6379:6379 redis:latest
```

## Usage

### Terminal 1: Start the Worker
```bash
npm run worker
```

The worker will listen for jobs and process them.

### Terminal 2: Add Jobs to the Queue
```bash
npm start
```

This will add several jobs to the queue with different configurations:
- Regular job
- Delayed job (2 seconds)
- High priority job

## What This Example Shows

1. **Queue Creation**: How to create a BullMQ queue
2. **Adding Jobs**: Different ways to add jobs (regular, delayed, prioritized)
3. **Worker Processing**: How to create a worker that processes jobs
4. **Job Events**: Listening to job completion and failure events

## Project Structure

- `index.js` - Adds jobs to the queue
- `worker.js` - Processes jobs from the queue
- `package.json` - Project dependencies and scripts

## Notes

- Make sure Redis is running before starting the worker or adding jobs
- The worker will continue running until you stop it (Ctrl+C)
- Jobs are processed asynchronously by the worker
