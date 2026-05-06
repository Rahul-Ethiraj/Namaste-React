import React from "react";
import ReactDOM from "react-dom/client";

/*
-Header

   Logo
   NavBar
-Body

   search
    restaurantList
    restaurantCard
-Footer

    copyright
    contact
    address
    mail

*/

const Header =()=>{

    return (

    <div className="header">
        <div className="logo-container">
            <img className="logo"src="https://logodix.com/logo/852971.jpg" alt="logo"/>
        </div>
    <div className="nav-items">
        <ul>
            <li>Home</li> 
            <li>About</li>
            <li>Contact</li>
            <li>Cart</li>
        </ul>  
    </div>
    </div>
    );
   
}

const Rescard = ()=>{
    return (
        <div className="res-card">
            <img className="res-img"  alt="Res-card Img" src="https://butteroverbae.com/wp-content/uploads/2020/10/karachi-chicken-biryani-11.jpg"/>
            <h3>SS Hydrabad</h3>
            <h4>South Indian, North Indian</h4>
            <h4>4.5 Stars</h4>
        </div>
    )
}

const Body = (_)=>{
    return (
        <div className="body">
        <div className="Search">Search</div>
        <div className="res-container">
            <Rescard/>
        </div>
        </div>
    );
    }





const AppLayout =()=>{
   return (
    <div className="app">
        <Header/>
        <Body/>
    </div>
   );
};


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<AppLayout/>);


