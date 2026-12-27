const bookmarkForm=document.getElementById("bookmark-form");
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
    const result=await createBookmark(bookmarkData);
})
document.addEventListener("DOMContentLoaded",()=>{
    loadBookmarks();
})