import { useEffect,useState } from "react"
function Twowaybind(){
    const[name,setName]=useState("");
    const handleChange=(e)=>{setName(e.target.value);}
    useEffect;{()=>{
        console.log("Updated name is:",name);
    },[name]}

    return(
        <>
        <p>This is from two way bind....</p>
        <input type="text" name="val" id="val" onChange={handleChange}/>
        <h2> name:{name}</h2>
        
        </>

    )
}
export default Twowaybind