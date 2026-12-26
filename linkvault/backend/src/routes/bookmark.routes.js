const express=require("express");
const router=express.Router();
const {createBookmark}=require("../controllers/bookmark.controller");
const {getBookmarks}=require("../controllers/bookmark.controller");
const{getBookmarkById}=require("../controllers/bookmark.controller");
const {updateBookmark}=require("../controllers/bookmark.controller");
const {deleteBookmark}=require("../controllers/bookmark.controller");
router.post("/",createBookmark);
router.get("/",getBookmarks);
router.get("/:id",getBookmarkById)
router.patch("/:id",updateBookmark);
router.delete("/:id",deleteBookmark);
module.exports=router;
