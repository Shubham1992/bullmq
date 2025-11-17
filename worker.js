import { Worker } from 'bullmq';

// Create a connection configuration
const connection = {
  host: 'localhost',
  port: 6379,
};

// Create a worker to process jobs
const worker = new Worker(
  'myQueue',
  async (job) => {
    console.log(`\n[Worker] Processing job ${job.id}...`);
    console.log(`[Worker] Job data:`, job.data);

    // Simulate some work
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Process the job data
    const result = `Processed: ${job.data.data} for user ${job.data.userId}`;
    console.log(`[Worker] Result: ${result}`);

    return result;
  },
  { connection }
);

// Listen to worker events
worker.on('completed', (job) => {
  console.log(`[Worker] Job ${job.id} completed successfully`);
});

worker.on('failed', (job, err) => {
  console.log(`[Worker] Job ${job?.id} failed:`, err.message);
});

worker.on('error', (err) => {
  console.error('[Worker] Error:', err);
});

console.log('Worker started! Waiting for jobs...\n');

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\nShutting down worker...');
  await worker.close();
  process.exit(0);
});

