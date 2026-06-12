import { useState } from "react";
import Contact from "./components/contact"

function App() {
  
  // let count=0;
  let [count,setCount]=useState(0)

function handleClick(){
  setCount(count++);
  console.log(count)
}
  return (
    <>
     <h1>Innoknowvex</h1>
      <h1>{count}</h1>
      <button onClick={handleClick}>INcrement</button>
   

     
    </>
  )
}

export default App
