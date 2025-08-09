import TargetUrlConfig from "./targetUrlConfig";
import ThemeConfig from "../theme/themsConfig";

const LinkConfig={
    forgotPassword:{
        target:TargetUrlConfig.forgotPassword,
        style:{ color: ThemeConfig.light.btnPrimary, textDecoration: 'none' },
        className:"",
        label:"Forgot Password"
    },
    
      signup:{
        target:TargetUrlConfig.signUp,
        style:{ color: ThemeConfig.light.btnPrimary, textDecoration: 'none' },
        className:"",
        label:"Signup"
    }
}
export default LinkConfig;