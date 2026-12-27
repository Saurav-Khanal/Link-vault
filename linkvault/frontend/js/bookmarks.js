const bookmarkList=document.getElementById("bookmark-list");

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
        <button class="delete-btn" data-id="${bookmark._id}">
        Delete
        </button>
        `;
        bookmarkElement.classList.add("bookmark-card");
        bookmarkList.appendChild(bookmarkElement);
    })
}

const loadBookmarks=async()=>{
    const bookmarks=await getBookmarks();
    renderBookmarks(bookmarks);
}