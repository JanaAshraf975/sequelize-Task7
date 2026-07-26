import dotenv from "dotenv";

dotenv.config();

import express from "express";
import { bootstrab } from "./src/app.controller.js";

const app=express();
const port=process.env.PORT;

app.get("/" , (req,res)=>{
    return res.json({message:"hello world"})
});


bootstrab(app,express);


app.listen(port,()=>{
    console.log(`Server is running on http://localhost:${port}`)
});