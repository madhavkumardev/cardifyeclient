import { Image  } from "react-bootstrap";



const ImageComp=({src,alt,style,className})=>{
    return(
         <img
            src={src}
            alt={alt}
            style={style}
            className={className}
          />
    )
}



export default ImageComp;