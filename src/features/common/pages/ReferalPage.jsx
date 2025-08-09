import { Card,Button } from "react-bootstrap";

const ReferalPage=()=>{
    return(    <Card className="text-white text-center border-0 p-4 mb-3" style={{ backgroundColor: '#007bff', borderRadius: '16px' }}>
                <h6 className="fw-bold">BOOST YOUR INCOME</h6>
                <p className="mb-3">Invite sub-partners or customers. Earn commission on every approved card or loan.</p>
                <Button variant="light" className="fw-bold px-4 py-2">View Referral Program</Button>
                <div className="mt-3" style={{ fontSize: '12px' }}>*Automated tracking enabled</div>
            </Card>)
}



export default ReferalPage;