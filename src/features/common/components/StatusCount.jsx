import { Card } from "react-bootstrap"

const StatusCount=({label,count})=>{
    return(
        <Card className="text-center border-0 shadow-sm p-2">
            <div className="fw-bold">{count}</div>
            <div className="text-muted small">{label}</div>
        </Card>
    )
}



export default StatusCount;