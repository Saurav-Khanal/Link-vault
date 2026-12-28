const bookmarkList=document.getElementById("bookmark-list");
bookmarkList.addEventListener("click",async(event)=>{
    if(event.target.classList.contains("delete-btn")){
        const id=event.target.dataset.id;
        const result=await deleteBookmark(id);
        if(result){
            await loadBookmarks();
        }else{
            alert("Failed to delete bookmark.Please try again.");
        }
    }else if(event.target.classList.contains("edit-btn")){
        const id=event.target.dataset.id;
        const bookmark=await getBookmarkById(id);
        if(!bookmark){
            alert("failed to fetch bookmark");
            return;
        }
        editingBookmarkId=id;
        document.getElementById("title").value=bookmark.title;
        document.getElementById("url").value=bookmark.url;
        document.getElementById("description").value=bookmark.description;
        document.getElementById("category").value=bookmark.category;
    }    
})
const renderBookmarks=(bookmarks)=>{
    bookmarkList.innerHTML="";
    if(bookmarks.length===0){
        bookmarkList.innerHTML="<p>No bookmarks saved yet</p>";
        return;
    }
    bookmarks.forEach((bookmark)=>{
        const bookmarkElement=document.createElement("div");
        bookmarkElement.innerHTML=`
        <h3>${bookmark.title}</h3>
        <a href="${bookmark.url}" target="_blank">${bookmark.url}</a>
        <p>${bookmark.description}</p>
        <p>Category:${bookmark.category}</p>
        <div class="bookmark-actions">
        <button class="delete-btn" data-id="${bookmark._id}">
        Delete
        </button>
        <button class="edit-btn" data-id="${bookmark._id}">
        Edit
        </button>
        </div>
        `;
        bookmarkElement.classList.add("bookmark-card");
        bookmarkList.appendChild(bookmarkElement);
    })
}

const loadBookmarks=async()=>{
    const bookmarks=await getBookmarks();
    renderBookmarks(bookmarks);
}