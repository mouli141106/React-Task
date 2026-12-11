function Conditionalcom(props){
    return(
        <>
        <p>This is from Conditional rendering......!</p>
        {
            props.isLoggedIn?
            (
                <div>Welcome Back!!!</div>
            )
            :
            (
                <div>Please login!!!</div>
            )
        }
        
         </>
    )
}
export default Conditionalcom;