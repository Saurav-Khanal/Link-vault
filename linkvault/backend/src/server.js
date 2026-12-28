const path = require("path");
const express=require("express");
const app=express();
require("dotenv").config();
const connectDB=require("./config/db");
const bookmarkRoutes=require("./routes/bookmark.routes");
const cors=require("cors");
app.use(express.static(path.join(__dirname, "../../frontend")));
app.use(cors());
app.use(express.json());
app.use("/api/bookmarks",bookmarkRoutes);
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
