import {useState, useEffect } from "react";


function EffectExample(){
  const [data, setData] = useState([]);


  useEffect(()=>{
    fetch("https://jsonplaceholder.typicode.com/todos")
     .then((response) => response.json())
     .then((json) => setData(json))
  }, []);



  return (
      <>
      
      <h1>Todos</h1>
      <ul>
      {data.map((item) => (
        <li key = {item.id}>{item.title}</li>
      ))}
      
      </ul>
      
      </>

  )

}


export default EffectExample;