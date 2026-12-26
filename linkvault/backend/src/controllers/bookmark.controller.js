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
const getBookmarks=async(req,res)=>{
    try{
        const bookmarks=await Bookmark.find();
        res.status(200).json({
            success:true,
            count:bookmarks.length,
            data:bookmarks
        })
    }catch(err){
        res.status(500).json({
            success:false,
            message:err.message
        })
    }
}

const getBookmarkById=async (req,res)=>{
    try{
        const bookmark=await Bookmark.findById(req.params.id);
        if(!bookmark){
            return res.status(404).json({
                success:false,
                message:"Bookmark not found"
            })
        }
        res.status(200).json({
            success:true,
            data:bookmark
        })
    }catch(err){
    res.status(500).json({
        success:false,
        message:error.message
    })        
    }
}

const updateBookmark=async(req,res)=>{
    try{
        const bookmark=await Bookmark.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new:true,
                runValidators:true
            }
        )
        if(!bookmark){
            return res.status(404).json({
                success:false,
                message:"Bookmark not found"
            })
        }
        res.status(200).json({
            success:true,
            message:"Bookmark updated successfully",
            data:bookmark
        })
    }catch(err){
        res.status(500).json({
            success:false,
            message:err.message
        })
    }
}

const deleteBookmark=async(req,res)=>{
    try{
        const bookmark=await Bookmark.findByIdAndDelete(req.params.id);
        if(!bookmark){
            return res.status(400).json({
                success:false,
                message:"Bookmark not found"
            })
        }
        res.status(200).json({
            success:true,
            message:"Bookmark deleted successfully"
        })
    }catch(err){
        res.status(500).json({
            success:false,
            message:err.message
        })
    }
}

module.exports={createBookmark,getBookmarks,getBookmarkById,updateBookmark,deleteBookmark}