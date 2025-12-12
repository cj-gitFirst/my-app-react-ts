import { Outlet } from 'react-router'
import './App.css'

function App() {
  return (
    <>
      <div>
        我是app首页
      </div>
      <Outlet />
    </>
  )
}

export default App
