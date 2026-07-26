import React, { Component } from "react";
import Home from "./../Home";
import About from "./../About";
import Portofolio from "./../Portofolio";
import Profile from "./../Profile";
import Work from "./../Work";
import Footor from "./../Footor";
import SocialMedia from "./../SocialMedia";

class Index extends Component {
  render() {
    return (
      <div>
        <Home />
        <Work />
        <Portofolio />
        <Profile />
        <About />
        <SocialMedia />
        <Footor />
      </div>
    );
  }
}

export default Index;
