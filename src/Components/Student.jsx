import { useState } from "react";
function Student(){
  const[count,setCount]=useState(50);
return(
    <>
    <h1>{count}</h1>
    <button onClick={()=> setCount(count+200)}>Add</button>
    <p>{count}</p>
    <button onClick={()=> setCount(count-20)}>Decrease</button>
     <h1>This is data from Student component</h1>

</>
)

}

export default Student