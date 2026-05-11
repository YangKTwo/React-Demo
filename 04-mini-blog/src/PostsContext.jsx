import { useState } from "react";
import { createContext } from "react";

const PostsContext = createContext(null)

export function PostsProvider({children}) {
    const [posts, setPosts] = useState([{id:1,title:'文章1',content:'内容1'},{id:2,title:'文章2',content:'内容2'},{id:3,title:'文章3',content:'内容3'}])

    return (
        <PostsContext.Provider value={{posts, setPosts}}>
            {children}
        </PostsContext.Provider>
    )
}

export {PostsContext}