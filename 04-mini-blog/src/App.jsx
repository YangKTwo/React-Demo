import './App.css'
import { Routes, Route } from 'react-router-dom'
import HomePage from './Home.jsx'
import PostPage from './Post.jsx'
import NewPostPage from './NewPost.jsx'
import { PostsProvider } from './PostsContext.jsx'

function App() {
  return (
    <main className="app">
      <h1>项目 4：迷你博客</h1>
      {/* 在此编写路由、Context、列表与表单 */}
      <PostsProvider>
      <Routes>
        <Route path='/' element={<HomePage />}></Route>
        <Route path='/post/:id' element={<PostPage />}></Route>
        <Route path='/new' element={<NewPostPage />}></Route>
      </Routes>
      </PostsProvider>
    </main>
  )
}

export default App
