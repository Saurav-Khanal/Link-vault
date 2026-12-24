const express=require("express");
const app=express();
require("dotenv").config();
const connectDB=require("./config/db");
const PORT=5000;
app.get("/",(req,res)=>{
    res.send("Welcome to linkvault api");
})
app.get("/api/health",(req,res)=>{
    res.json({
        "success":true,
        "message":"LinkVault API is running"
    })
})

const startServer=async()=>{
    try{
        await connectDB();
        app.listen(process.env.PORT,()=>{
            console.log(`server running on port ${process.env.PORT}`);
        })
    }catch(err){
        console.log("server failed:",err.message);
    }
}

startServer();