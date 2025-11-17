import { Queue } from 'bullmq';

// Create a connection configuration
const connection = {
  host: 'localhost',
  port: 6379,
};

// Create a queue
const myQueue = new Queue('myQueue', { connection });

async function addJobs() {
  console.log('Adding jobs to the queue...\n');

  // Add a simple job
  const job1 = await myQueue.add('process-data', {
    userId: 1,
    data: 'Hello from job 1',
  });
  console.log(`Job ${job1.id} added:`, job1.data);

  // Add another job with delay
  const job2 = await myQueue.add(
    'process-data',
    {
      userId: 2,
      data: 'Hello from job 2 (delayed)',
    },
    {
      delay: 2000, // 2 seconds delay
    }
  );
  console.log(`Job ${job2.id} added (with 2s delay):`, job2.data);

  // Add a job with priority
  const job3 = await myQueue.add(
    'process-data',
    {
      userId: 3,
      data: 'Hello from job 3 (high priority)',
    },
    {
      priority: 1, // Higher priority (lower number = higher priority)
    }
  );
  console.log(`Job ${job3.id} added (high priority):`, job3.data);

  console.log('\nAll jobs added! Check the worker output to see them being processed.');
  console.log('Press Ctrl+C to exit.\n');  
}

// Listen to job events
myQueue.on('completed', (job) => {
  console.log(`\n✓ Job ${job.id} completed!`);
});

myQueue.on('failed', (job, err) => {
  console.log(`\n✗ Job ${job?.id} failed:`, err.message);
});

// Start adding jobs
addJobs().catch(console.error);

