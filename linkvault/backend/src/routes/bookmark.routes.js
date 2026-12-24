const express=require("express");
const router=express.router();
const {createBookmark}=require("../controllers/bookmark.controller");
router.post("/",createBookmark);
module.exports=router;