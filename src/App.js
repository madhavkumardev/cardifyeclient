import 'bootstrap/dist/css/bootstrap.min.css';
import LoginPage from './features/auth/pages/Login';
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import SignupPage from './features/auth/pages/Signup';
import ForgotPasswordPage from './features/auth/pages/ForgotPassword';
import DashboardHome from './features/common/pages/Home';
import TargetUrlConfig from './utils/targetUrlConfig';
import IndexPage from './features/website/pages/IndexPage';
import ProductPage from './features/website/pages/ProductPage';
import CreditCardPage from './features/website/pages/CreditCardPage';
import LoanSuggestionPage from './features/website/pages/LoanSuggetionPage';
import AboutPage from './features/website/pages/AboutPage';
import BlogPage from './features/website/pages/BlogPage';
function App() {
  return (
   <BrowserRouter>
   <Routes>
    <Route path='/' element={<IndexPage/>}></Route>
    <Route  path={TargetUrlConfig.products} element={<ProductPage/>}></Route>
        <Route  path='/credit-card' element={<CreditCardPage/>}></Route>
        <Route  path={TargetUrlConfig.loans} element={<LoanSuggestionPage/>}></Route>
        <Route  path={TargetUrlConfig.aboutUs} element={<AboutPage/>}></Route>
        <Route  path={TargetUrlConfig.blog} element={<BlogPage/>}></Route>
    <Route path={TargetUrlConfig.login} element={<LoginPage/>}></Route>
    <Route path={TargetUrlConfig.signUp} element={<SignupPage/>}></Route>
    <Route path={TargetUrlConfig.forgotPassword} element={<ForgotPasswordPage></ForgotPasswordPage>}></Route>
    <Route path={TargetUrlConfig.homePage} element={<DashboardHome/>}></Route>
   </Routes>
   </BrowserRouter>
  );
}
export default App;



