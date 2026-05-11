import './App.css'
import { useState, useEffect } from 'react'
function App() {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')
  useEffect(()=> {
    const fetchMovies = async () => {
      try {
        const response = await fetch('https://api.sampleapis.com/movies/animation')
        if(!response.ok) throw new Error('Failed to fetch movies')
        const res = await response.json()
        setMovies(res.slice(0,10))
      }catch(err){
        setError(err.message)
      }finally{
        setLoading(false)
      }
    }
    fetchMovies()
  },[])
    const q = search.trim()
    const filtered = q === '' ? movies : movies.filter((item)=>item.title.toLowerCase().includes(q.toLowerCase()))

  return (
    <main className="app">
      <h1>项目 3：电影卡片</h1>
      {/* 在此编写请求、列表与搜索 */}
      <input type='text' placeholder='搜索' value={search} onChange={((e)=>setSearch(e.target.value))}></input>
      {loading && <p>加载中...</p>}
      {error && <p>{error}</p>}
      {!loading && !error && (
        /* 卡片列表 */
        <div className = "grid">
          {filtered.map((item)=> (
            <article key={item.id}>
              <img src={item.posterURL} alt={item.title}/>
              <h2>{item.title}</h2>
            </article>
          ))}
        </div>
      )}
    </main>
  )
}

export default App
