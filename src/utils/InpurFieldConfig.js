// utils/InputFieldConfig.js

import { FaUserAlt, FaLock } from "react-icons/fa";
import ThemeConfig from "../theme/themsConfig";

const InputFieldConfig = {
  login: {
    userId: {
      className: "mb-4  mt-4 position-relative",
      icon: <FaUserAlt className="input-icon position-absolute" style={{color:ThemeConfig.light.btnPrimary}} />,
      type: "text",
      placeholder: "Enter User ID",
      style: {
        paddingLeft: "40px",
        border: "none",
        borderBottom: `1px solid ${ThemeConfig.light.btnPrimary}`,
        borderRadius: 0,
        backgroundColor: "transparent",
        outline: "none",
        boxShadow: "none",
      },
    },

    password: {
      className: "mb-4 mt-4 position-relative",
      icon: <FaLock className="input-icon position-absolute" style={{color:ThemeConfig.light.btnPrimary}} />,
      type: "password",
      placeholder: "Enter Password",
      style: {
        paddingLeft: "40px",
        border: "none",
        borderBottom: `1px solid ${ThemeConfig.light.btnPrimary}`,
        borderRadius: 0,
        backgroundColor: "transparent",
        outline: "none",
        boxShadow: "none",
      },
    },
  },


  signUp:{
    fullName: {
      className: "mb-4  mt-4 position-relative",
      icon: <FaUserAlt className="input-icon position-absolute" style={{color:ThemeConfig.light.btnPrimary}} />,
      type: "text",
      placeholder: "Full Name",
      style: {
        paddingLeft: "40px",
        border: "none",
        borderBottom: `1px solid ${ThemeConfig.light.btnPrimary}`,
        borderRadius: 0,
        backgroundColor: "transparent",
        outline: "none",
        boxShadow: "none",
      },
    },



    contactNumber: {
      className: "mb-4  mt-4 position-relative",
      icon: <FaUserAlt className="input-icon position-absolute" style={{color:ThemeConfig.light.btnPrimary}} />,
      type: "text",
      placeholder: "Contact Number",
      style: {
        paddingLeft: "40px",
        border: "none", 
        borderBottom: `1px solid ${ThemeConfig.light.btnPrimary}`,
        borderRadius: 0,
        backgroundColor: "transparent",
        outline: "none",
        boxShadow: "none",
      },
    },
    
  }
};

export default InputFieldConfig;
