
import { Form } from "react-bootstrap";


const InputFieldComp=({className,icon,type,placeholder,style})=>{
    return(
        <Form.Group className={className}>
                     {icon}
            <Form.Control
              type={type}
              placeholder={placeholder}
              style={style}
            />
          </Form.Group>
    )
}

export default InputFieldComp;