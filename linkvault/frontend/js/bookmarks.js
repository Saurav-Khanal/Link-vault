const bookmarkList=document.getElementById("bookmark-list");

const renderBookmarks=(bookmarks)=>{
    bookmarkList.innerHTML="";
    if(bookmarks.length===0){
        bookmarkList.innerHTML="<p>No bookmarks saved yet</p>";
        return;
    }
}