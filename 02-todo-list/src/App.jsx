import './App.css'
import {useState} from 'react'

function App() {
  const [todo, setTodo] = useState('')
  const [todos, setTodos] = useState([])
  const [filter, setFilter] = useState('all')
  const activeCount = todos.filter(item => !item.done).length
  const doneCount = todos.filter(item => item.done).length
  const filteredTodos = (mode) => {
    if(mode === 'all') return todos
    if(mode === 'active') return todos.filter(item => !item.done)
    if(mode === 'done') return todos.filter(item => item.done)
      return []
  }
  function handleAddTodo() {
    const text = todo.trim()
    if(text === '') return
    setTodos((prev)=>[{id:Date.now(),text:text,done: false},...prev])
    setTodo('')
  }
  function handleTodo(id) {
    setTodos((prev)=>prev.map(item=>item.id === id ? {...item,done:!item.done}:item))
  }
  function handleDelete(id) {
    setTodos((prev)=>prev.filter(item=> item.id !== id))
  }
  return (
    <main className="app">
      <h1>项目 2：待办列表</h1>
      {/* 在此编写待办 UI 与逻辑 */}
      <input type="text" placeholder="请输入待办事项" value={todo} onChange={e=>setTodo(e.target.value)}/>
      <button onClick={handleAddTodo}>添加</button>
      <ul>
        {filteredTodos(filter).map((item)=>(<li key={item.id} style={{textDecoration: item.done ? 'line-through' : 'none'}}>{item.text}<button onClick={()=>handleTodo(item.id)}>done</button><button onClick={()=>handleDelete(item.id)}>删除</button></li>))}
      </ul>
      <p>待完成：{activeCount}</p>
      <p>已完成：{doneCount}</p>
      <button onClick={()=>setFilter('all')}>全部</button>
      <button onClick={()=>setFilter('active')}>未完成</button>
      <button onClick={()=>setFilter('done')}>已完成</button>
    </main>
  )
}

export default App
