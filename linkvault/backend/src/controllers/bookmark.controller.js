const Bookmark=require("../models/bookmark.model");
const createBookmark=async (req,res)=>{
    try{
        const {title,url,description,category}=req.body;
        const bookmark=await Bookmark.create({
            title,
            url,
            description,
            category
        })
        res.status(201).json({
            success:true,
            message:"Bookmark created successfully",
            data:bookmark
        });
    }catch(err){
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}
module.exports={
    createBookmark
}