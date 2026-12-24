const express=require("express");
const router=express.Router();
const {createBookmark}=require("../controllers/bookmark.controller");
router.post("/",createBookmark);
module.exports=router;