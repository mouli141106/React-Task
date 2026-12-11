import { useEffect,useState } from "react"

function LocalStorage(){

    const[value1,SetValue1]=useState();
    const[value2,SetValue2]=useState();

    const handlechange=(e)=>{
        SetValue1(e.target.value);
    }
   
     const save=()=>{
        if(value1){
            localStorage.setItem("KeyOfDemo",value1);
        }
     }
     const view=()=>{
        let a=localStorage.getItem("KeyOfDemo");
        if(a){
            SetValue2(a);
        }
     }
    return(
        <>
        <p> This ia from localstorage</p>

        <input type="text" placeholder="Enter Value...." onClick={handlechange}/>
        <button onClick={save}>Save at Local Storage </button>
        <h2>Values from the local Storage</h2>
        <button onClick={view}>View from local Storage</button>
        <p>{value2}</p>

        </>
    )
}
export default LocalStorage

