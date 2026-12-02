import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Cont from './cont'
import Sample from './Sample'

function App() {
  const[name,setName] = useState("");

  return (   
      <Sample></Sample>
    // <div>
    // <input>
    // type = "text"placeholder = "Enter the name" value = {name} 
    // onChange{(e) => setName(e.target.value)}
    // </input>
    // <h2>
    // hello {name || guest }</h2>
    // </div>
  )
}
export default App;
