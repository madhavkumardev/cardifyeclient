import themeConfig from '../theme/themsConfig';

const buttonConfig={

    // this is login button section buton  value that appear in the login page
    login:{
        type:"button",
        label:"login",
        style:{
               border: 'none',
    padding: '10px',
    borderRadius: '10px',
    fontWeight: 'bold',
    color: themeConfig.light.btnFontColor,
    transition: '0.3s'
        },
        onclick:()=>{}, // empty,
        name:"login-btn",
        className:"login-btn"

    },



    // login page - cardifye app tagline One Platform.  <span style={{ fontWeight: 300 }}>AI-Driven</span>

    cardifyeTagLine:{

         type:"button",
        label:(<>
             One Platform. <b>AI-Driven</b>
        </>),
        style:{
               border: 'none',
    padding: '10px',
    borderRadius: '10px',
    fontWeight: 'bold',
    color: themeConfig.light.btnFontColor,
    transition: '0.3s'
        },
        onclick:()=>{}, // empty,
        name:"login-btn",
        className:"login-btn"

    }
}


export default buttonConfig;