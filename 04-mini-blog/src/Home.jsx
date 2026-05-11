import { useContext } from "react"
import { PostsContext } from "./PostsContext.jsx"
import { Link } from "react-router-dom"

export default function HomePage() {
    const {posts} = useContext(PostsContext)
    return (
        <nav>
            <Link to='/new'>发布</Link>
            <ul>
            {posts.map((post)=>(
                <li key={post.id}>
                    <Link to={`/post/${post.id}`}>{post.title}</Link>
                </li>
            ))}
        </ul>
        </nav>
        
    )
}
