const bookmarkForm=document.getElementById("bookmark-form");
let editingBookmarkId = null;
bookmarkForm.addEventListener("submit",async(event)=>{
    event.preventDefault();
    const title=document.getElementById("title").value;
    const url=document.getElementById("url").value;
    const description=document.getElementById("description").value;
    const category=document.getElementById("category").value;
    const bookmarkData={
        title,
        url,
        description,
        category
    }
    let result;
    if(editingBookmarkId){
        result=await updateBookmark(editingBookmarkId,bookmarkData);
    }else{
        result=await createBookmark(bookmarkData);
    }
    if(result){
        bookmarkForm.reset();
        editingBookmarkId=null;
        await loadBookmarks();
    }else{
        alert("failed to save bookmark.please try again");
    }
})
document.addEventListener("DOMContentLoaded",()=>{
    loadBookmarks();
})