import {  FaCreditCard, FaHome, FaChartLine, FaBook, FaUserFriends} from 'react-icons/fa';

const BottomNav=()=>{
    return(        <div className="fixed-bottom d-flex justify-content-around bg-white border-top py-2" style={{ zIndex: 1000 }}>
                <div className="text-center text-primary">
                    <FaHome size={20} />
                    <div style={{ fontSize: '12px' }}>Home</div>
                </div>
                <div className="text-center text-muted">
                    <FaCreditCard size={20} />
                    <div style={{ fontSize: '12px' }}>Products</div>
                </div>
                <div className="text-center text-muted">
                    <FaChartLine size={20} />
                    <div style={{ fontSize: '12px' }}>Growth</div>
                </div>
                <div className="text-center text-muted">
                    <FaBook size={20} />
                    <div style={{ fontSize: '12px' }}>Training</div>
                </div>
                <div className="text-center text-muted">
                    <FaUserFriends size={20} />
                    <div style={{ fontSize: '12px' }}>Team</div>
                </div>
            </div>)
}

export default BottomNav;