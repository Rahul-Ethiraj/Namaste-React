
import IMG_URL from "../utils/constants";
import { useState } from "react";




const Header =()=>{


   const [Namelogin, setNamelogin]= useState("Login");
    
    console.log("Header Rendered")
    

    return (

    <div className="header">
        <div className="logo-container">
            <img className="logo"src={IMG_URL} alt="logo"/>
        </div>
    <div className="nav-items">
        <ul>
            <li>Home</li> 
            <li>About</li>
            <li>Contact</li>
            <li>Cart</li>
            <button className="login-btn" onClick={()=>{
                Namelogin === "Login" ? setNamelogin("Logout"): setNamelogin("Login");
            }}>
                {Namelogin}
            </button>
        </ul>  
    </div>
    </div>
    );
   
}

export default Header;
