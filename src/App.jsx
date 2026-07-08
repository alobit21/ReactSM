import { useState } from 'react'
 

 
 function NameList(){
  const [list, setList] = useState(["Aloyce","mac","atanasi"]);
  const [name, setName] = useState("");



  function onAddName(){
    setList([...list, name]);
    setName("");
  }



  return(
<>
<ul>
{list.map((name) =>(
  <li key={name}>{name}</li>
))}
</ul>

<input
  type="text"
  value={name}
  onChange={(e) =>  setName(e.target.value)}
  />

  <button onClick={onAddName}>Add name</button>
</>

  )
 }

function Counter() {

  const [count, setCount] = useState(0)
 
   function addOne(){
     setCount(count+1);
   }
  return (
    <>
    <h1>native useState</h1>
    <button onClick={addOne}>
 Count = {count}
    </button>
    </>

    
  )
}

 


function App(){
 
  return(
    <>
    <h1>native useState</h1>
     <Counter/>
     <NameList/>
    </>
  )
}

export default App;
