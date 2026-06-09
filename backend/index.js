  // i am change here the type becuase i want the import and export method instead of require to any package 

import express from 'express'
import dotenv from 'dotenv'

import connectDb from './config/connectDb.js';
import dns from 'dns';
dns.setServers(["1.1.1.1", "8.8.8.8"]);
dotenv.config();
const PORT = process.env.PORT || 7000;

const app = express();



app.get("/",(req,res)=>{
    return res.json({message:"Hello World"});
})

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
    connectDb();
})