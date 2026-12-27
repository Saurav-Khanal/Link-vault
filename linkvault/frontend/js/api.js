const API_URL="http://localhost:5000/api/bookmarks";

const getBookmarks=async()=>{
    try{
        const response=await fetch(API_URL);
        if(!response.ok){
            throw new Error("Failed to fetch bookmarks");
        }
        const result=await response.json();
        return result.data
    }catch(err){
        console.log("Error fetching bookmarks:",err.message);
        return [];
    }
}

const getBookmarkById=async(id)=>{
    try{
    const response=await fetch(`${API_URL}/${id}`);
    if(!response.ok){
        throw new Error("Failed to fetch bookmark");
    }
    const result=await response.json();
    return result.data;
    }catch(err){
        console.log("Error fetching bookmark:",err.message);
        return null;
    }
}

const createBookmark=async(bookmarkData)=>{
  try{
    const response=await fetch(API_URL,{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(bookmarkData)
    })
    if(!response.ok){
        throw new Error("failed to create bookmark");
    }
    const result=await response.json();
    return result.data;
  }catch(err){
    console.log("Error creating bookmark",err.message);
    return null;
  } 
}

const updateBookmark=async(id,bookmarkData)=>{
    try{
        const response=await fetch(`${API_URL}/${id}`,{
            method:"PATCH",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(bookmarkData)
        })
        if(!response.ok){
            throw new Error("failed to update bookmark");
        }
        const result=await response.json();
        return result.data;
    }catch(err){
        console.log("Error updating bookmark",err.message);
        return null;
    }
}

const deleteBookmark=async(id)=>{
    try{
        const response=await fetch(`${API_URL}/${id}`,{
        method:"DELETE"
        })
        if(!response.ok){
            throw new Error("failed to delete bookmark");
        }
        const result=await response.json();
        return result;
    }catch(err){
        console.log("Error deleting bookmark:",err.message);
        return null;
    }
}