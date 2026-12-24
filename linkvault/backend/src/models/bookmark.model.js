const mongoose=require("mongoose");
const bookmarkschema=new mongoose.Schema({
    title:{
        type:String,
        required:true,
        trim:true
    },
    url:{
        type:String,
        required:true,
        trim:true,
    },
    description:{
        type:String,
        default:""
    },
    category:{
        type:String,
        default:"General"
    }
},{
    timestamps:true
}
);
const Bookmark=mongoose.model("Bookmark",bookmarkschema);
module.exports=Bookmark;