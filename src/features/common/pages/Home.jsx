import React from 'react';
import { Container, Row, Col, Card, Button, Badge, ProgressBar } from 'react-bootstrap';
import { FaBell, FaQuestionCircle, FaRupeeSign, FaCoins, FaCreditCard, FaHome, FaChartLine, FaBook, FaUserFriends, FaArrowRight, FaUsers, FaBank } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import EarningCard from '../components/EarningCard';
import ProgressBarC from '../components/ProgressBar';
import StatusCount from '../components/StatusCount';
import BottomNav from './common/BottomNav';
import { earningData } from '../data/earningData';
import { progressBarData } from '../data/progressBarData';
import { statusCountData } from '../data/statusCountData';
import ReferalPage from './ReferalPage';

const profileIcon = "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"; // placeholder icon

const PartnerDashboard = () => {


    return (
        <Container fluid className="p-3" style={{ backgroundColor: '#fff', minHeight: '100vh' }}>

            {/* Top Profile Bar */}
            <div className="d-flex justify-content-between align-items-center mb-3">
                <div className="d-flex align-items-center">
                    <img src={profileIcon} alt="Partner" style={{ height: '40px', borderRadius: '50%' }} className="me-2" />
                    <div>
                        <div className="text-muted small">Welcome Back</div>
                        <div className="fw-bold">
                            Partner Name <Badge bg="success" className="ms-2">Verified</Badge>
                        </div>
                    </div>
                </div>
                <div className="d-flex align-items-center gap-3">
                    <FaQuestionCircle size={20} />
                    <FaBell size={20} />
                </div>
            </div>

            {/* Earnings & Performance */}
            <Row className="mb-3">
                {earningData.map((item, index) => (

                    <Col xs={6} key={index}>
                        <EarningCard icon={item.icon} amount={item.amount} title={item.title}></EarningCard>
                    </Col>

                ))

                }

            </Row>

            {/* Multi-bank Business Overview */}
            <Card className="border-0 shadow-sm p-3 mb-3">
                <div className="fw-bold mb-2">Multi-Bank Business Overview</div>


                {progressBarData.map(item => (
                    <ProgressBarC key={item.bank} bank={item.bank} progress={item.progress} />
                ))}

            </Card>

            {/* Application Status Summary */}
            <Row className="mb-3">



                            {
                                statusCountData.map((item,index)=>

                                     <Col xs={item}>

                                        <StatusCount count={item.count} label={item.status}></StatusCount>

                </Col>

                                )
                            }




            </Row>

            {/* Apply Credit & Loan */}
            <Card className="border-0 shadow-sm p-3 d-flex flex-row align-items-center justify-content-between mb-3">
                <div className="d-flex align-items-center">
                    <FaCreditCard size={30} className="text-primary me-3" />
                    <div>
                        <div className="fw-semibold">Apply for Products</div>
                        <div className="text-muted small">Start card or loan application for clients</div>
                    </div>
                </div>
                <FaArrowRight />
            </Card>

            {/* Referral and Contest */}
                <ReferalPage></ReferalPage>

            {/* Partner Insights */}
            <Card className="text-center border-0 shadow-sm p-3 mb-5">
                <FaUsers className="text-primary mb-2" size={24} />
                <div className="fw-bold">Track Your Team</div>
                <div className="text-muted small">Monitor performance of sub-partners</div>
            </Card>

            {/* Bottom Navigation */}
                    <BottomNav></BottomNav>

        </Container>
    );
};

export default PartnerDashboard;