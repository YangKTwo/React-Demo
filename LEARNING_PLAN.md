# React 渐进学习计划

## 开发环境

- 脚手架：Vite（比 CRA 快，官方推荐）
- VSCode 必装插件：**ES7+ React/Redux/React-Native snippets**

### 创建项目命令

```bash
npm create vite@latest 项目名 -- --template react
cd 项目名
npm install
npm run dev
```

---

## 项目 1：计数器（Counter）

**目标知识点：JSX、函数组件、useState、事件处理**

### 功能要求
- 显示一个数字，点 + 加 1，点 - 减 1，点重置归零
- 数字大于 0 时显示绿色，小于 0 时显示红色

### 你会学到的知识点
- **JSX**：不是 HTML，是 JavaScript 的语法糖（`className` 不是 `class`，`{}` 里可以写 JS 表达式）
- **组件**：就是一个返回 JSX 的函数
- **useState**：React 的"记忆"——数据变了，页面自动重新渲染
- **onClick**：React 中的事件绑定方式

### 关键代码模式
```jsx
import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)}>-</button>
      <button onClick={() => setCount(0)}>重置</button>
    </div>
  )
}
```

### 延伸练习
- 加一个输入框，让用户自定义每次加减的步长
- 限制计数器范围在 -10 到 10 之间

---

## 项目 2：待办事项列表（Todo List）

**目标知识点：表单受控组件、列表渲染(key)、Props 父子通信、数组状态更新**

### 功能要求
- 输入框 + 添加按钮，下面显示待办列表
- 点击某一项切换"完成/未完成"（加删除线效果）
- 点击删除按钮移除该项

### 你会学到的知识点
- **受控组件**：input 的值由 React state 控制，不是 DOM 控制
- **列表渲染**：`.map()` 遍历数组生成 JSX，每条必须有唯一的 `key`
- **不可变更新**：更新数组 state 用 `[...arr, newItem]` 或 `.filter()`，而不是 `push/splice`
- **Props**：父组件传给子组件的数据，数据单向流动

### 关键代码模式
```jsx
// 添加
const addTodo = () => {
  setTodos([...todos, { id: Date.now(), text, done: false }])
}
// 切换完成状态（不可变更新）
const toggleTodo = (id) => {
  setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t))
}
// 删除
const deleteTodo = (id) => {
  setTodos(todos.filter(t => t.id !== id))
}
```

### 延伸练习
- 统计待完成/已完成数量
- 三个筛选按钮："全部"、"未完成"、"已完成"

---

## 项目 3：电影卡片（Movie Cards）

**目标知识点：useEffect、API 请求、loading/error 状态**

### 功能要求
- 页面加载时自动从 API 拉取电影列表
- 用卡片展示电影海报、标题、年份
- 加载中显示 loading 文字，出错显示错误提示
- 顶部有搜索框，输入关键词筛选

### 推荐 API
- TMDB API：`https://www.themoviedb.org/`（免费注册获取 key）
- 公开备选：`https://api.sampleapis.com/movies/animation`

### 你会学到的知识点
- **useEffect**：副作用 Hook——组件渲染后执行的操作（如请求数据）
- **依赖数组 `[]`**：空数组表示"只在第一次渲染时执行一次"
- **状态模式**：`loading` → `loaded` → `error` 的分支 UI 处理
- **async/await**：在 React 中的正确写法（useEffect 回调不能直接是 async）

### 关键代码模式
```jsx
const [movies, setMovies] = useState([])
const [loading, setLoading] = useState(true)
const [error, setError] = useState(null)

useEffect(() => {
  const fetchMovies = async () => {
    try {
      setLoading(true)
      const res = await fetch('https://api.sampleapis.com/movies/animation')
      if (!res.ok) throw new Error('请求失败')
      const data = await res.json()
      setMovies(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }
  fetchMovies()
}, []) // 空依赖 = 只在组件挂载时执行一次
```

### 延伸练习
- 把数据请求逻辑抽成一个自定义 Hook `useFetch(url)`
- 给搜索框加防抖效果

---

## 项目 4：迷你博客（Mini Blog）

**目标知识点：React Router 多页面、useContext 全局状态、基本 CRUD**

### 额外安装
```bash
npm install react-router-dom
```

### 功能要求
- 首页（`/`）：文章列表，每篇显示标题和摘要
- 详情页（`/post/:id`）：点击文章进入详情，URL 带 id
- 发布页（`/new`）：表单新建文章（标题 + 正文）
- 用 Context 管理所有文章数据，各页面共享

### 你会学到的知识点
- **React Router**：前端路由，实现页面切换但不刷新浏览器
- **`useParams()`**：从 URL 中提取动态参数（如文章 id）
- **`useNavigate()`**：代码控制页面跳转
- **useContext**：跨组件共享数据，避免 props 层层传递
- **CRUD**：创建、读取、更新、删除的完整思路

### 关键代码模式
```jsx
// 路由配置
import { BrowserRouter, Routes, Route } from 'react-router-dom'

<BrowserRouter>
  <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/post/:id" element={<PostPage />} />
    <Route path="/new" element={<NewPostPage />} />
  </Routes>
</BrowserRouter>

// ——— 详情页中获取 URL 参数 ———
import { useParams } from 'react-router-dom'
const { id } = useParams()

// ——— 跳转 ———
import { useNavigate } from 'react-router-dom'
const navigate = useNavigate()
navigate('/') // 跳回首页

// ——— 全局状态（Context）搭建步骤 ———
// 第一步：createContext 创建容器
// 第二步：<Provider> 提供数据
// 第三步：useContext 消费数据
```

### 延伸练习
- 加"编辑文章"功能
- 用 `localStorage` 持久化数据（刷新不丢失）
- 给表单加校验

---

## 学习顺序 & 时间建议

```
01-counter  →  02-todo-list  →  03-movie-cards  →  04-mini-blog
   (1天)           (1-2天)           (2天)               (3天)
```

### 学习原则
1. **不要跳**：知识点是递进的，每个项目依赖前一个的基础
2. **先动手后看答案**：遇到报错先自己排查，每个错误都是一次学习
3. **延伸练习必须做**：核心功能只是看懂，延伸练习才是真的学会
4. **React 官方文档**（react.dev）是最好的参考，比任何视频教程都清晰
