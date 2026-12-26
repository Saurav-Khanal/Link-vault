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