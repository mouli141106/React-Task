import axios from "axios"
import { useEffect,useState } from "react";
function Apiinteg(){
    const[users,setUsers]=useState([]);
    const[loader,setLoader]=useState(true);
useEffect(()=>{
    axios.get("https://jsonplaceholder.typicode.com/users")
    .then(response=>{
        console.log(response);
        setUsers(response.data);
        setLoader(false);
    })
    .catch(error=>{
        console.log("Error occured",error);
        setLoader(false);
    })
},[])
return(
    <>
    <h1>This is the content from api Componenets</h1>
    <div>
        {
            users.map(user=>(
                <li><p>{user.name}-{user.email}-{user.phone}</p></li>
            ))
        }
    </div>
    </>
)
}export default Apiinteg