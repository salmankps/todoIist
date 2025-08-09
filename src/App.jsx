import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Todo from './assets/components/to-doFied'

function App() {
  const [count, setCount] = useState(0)

  return (
    
    <div>
      <Todo></Todo>
    </div>
  );
}

export default App

