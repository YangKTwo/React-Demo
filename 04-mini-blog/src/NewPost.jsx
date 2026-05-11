import { useContext } from "react"
import { PostsContext } from "./PostsContext.jsx"
import { useNavigate } from "react-router-dom"
import { useState } from "react"


export default function NewPostPage() {
    const {setPosts} = useContext(PostsContext)
    const [title,setTitle] = useState('')
    const [content,setContent] = useState('')
    const navigate = useNavigate()
    function handleSubmit(e) {
        e.preventDefault()
        setPosts((prev)=>[...prev,{id:Date.now(),title,content}])
        setTitle('')
        setContent('')
        navigate('/')
    }
    return (
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="标题" value={title} onChange={(e)=>setTitle(e.target.value)}/>
            <textarea placeholder="内容" value={content} onChange={(e)=>setContent(e.target.value)}/>
            <button type="submit">发布</button>
        </form>
    )
  }