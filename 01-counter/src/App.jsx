import './App.css'
import {useState} from 'react'
function App() {
  const [count, setCount] = useState(0);
  return (
    <main className="app">
      <h1 className='h1'>项目 1：计数器<span className='span' style={{color: count > 0 ? 'green' : count < 0 ? 'red' : 'black'}}>{count}</span></h1>
      <button className='button1' onClick={() => setCount((count) => count + 1)} disabled={count >=20}>+</button>
      <button className='button2' onClick={()=>setCount(count=> count-1)} disabled={count <= -20}>-</button>
      <button className='button3' onClick={()=>setCount(0)}>重置</button>
      <button onClick={()=>setCount((count)=>count+10)} disabled={count + 10 >20}>+10</button>
      <button onClick={()=>setCount((count)=>count-10)} disabled={count - 10 < -20}>-10</button>
      <button onClick={()=>setCount((count)=>Math.min(20,count+10))}>+10</button> //取20和count+10中的最小值
    </main>
  )
}

export default App
