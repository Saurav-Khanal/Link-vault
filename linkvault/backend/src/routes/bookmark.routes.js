const express=require("express");
const router=express.Router();
const {createBookmark}=require("../controllers/bookmark.controller");
const {getBookmarks}=require("../controllers/bookmark.controller");
router.post("/",createBookmark);
router.get("/",getBookmarks);
module.exports=router;
