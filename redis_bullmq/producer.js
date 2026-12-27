// connects to the redis and adds job to the que 


import { Queue } from "bullmq";

// task-queue is the name of this particular queue,worker has to connect to the same one
const taskQueue = new Queue("task-queue", {connection: {host: "localhost",
                                                  port: 6379}} );

// a function that adds job to que ()
const producejob = async ()=>{
      const result = await taskQueue.add("process-task", {name:"ameek"});}


producejob();
