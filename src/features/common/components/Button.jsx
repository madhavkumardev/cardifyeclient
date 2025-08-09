import { Button } from "react-bootstrap";



const ButtonComp=({type,style,onClick,label})=>{
    return(
 
        <Button type={type} style={style} onClick={onclick}>{label}</Button>
    )
}


export default ButtonComp;