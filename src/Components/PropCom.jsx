function Procom(props){
    console.log(props);
    return(
        <>
        <p>This is sample for props...</p>
        <p>{props.name}</p>
        <p>{props.desc}</p>
        </>
    )
}
export default Procom
