import { useParams } from 'react-router-dom'
import { useContext } from 'react'
import { PostsContext } from './PostsContext.jsx'

export default function PostPage() {
    const {id} = useParams()
    const {posts} = useContext(PostsContext)
    const post = posts.find((post)=>String(post.id) === String(id))
    if(!post) return <p>文章不存在</p>
    return (
        <main>
            <h1>{post.title}</h1>
            <p>{post.content}</p>
        </main>
    )
  }