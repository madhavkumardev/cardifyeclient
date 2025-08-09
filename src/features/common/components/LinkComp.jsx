import { Link } from "react-router-dom";


const LinkComp=({target,style,className,label})=>{
    return(
         <Link to={target} className={className} style={style}>
                {label}
              </Link>
    )
}


export default LinkComp;