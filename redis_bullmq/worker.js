import { Worker } from "bullmq";


const worker = new Worker( "task-queue", async (job) => {
    
                           console.log(`this is job ${job.id} `)
                           console.log(job.data);},
    
      {connection:{ host: "localhost",
      port: 6379}}
);