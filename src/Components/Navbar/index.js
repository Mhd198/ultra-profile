import React from "react";
import {
  NavbarSection,
  Logo,
  LogoText,
  UlList,
  ListItem,
  StyledLink,
} from "./style.js";

const Navbar = () => {
  return (
    <NavbarSection>
      <div className="container">
        <Logo>
          <LogoText>Ultra Profile</LogoText>
        </Logo>
        <UlList>
          <ListItem>
            <StyledLink to="/">Home</StyledLink>
          </ListItem>
          <ListItem>
            <StyledLink to="#">Work</StyledLink>
          </ListItem>
          <ListItem>
            <StyledLink to="#">Portfolio</StyledLink>
          </ListItem>
          <ListItem>
            <StyledLink to="#">Resume</StyledLink>
          </ListItem>
          <ListItem>
            <StyledLink to="#">About</StyledLink>
          </ListItem>
          <ListItem>
            <StyledLink to="/contact">Contact</StyledLink>
          </ListItem>
        </UlList>
      </div>
    </NavbarSection>
  );
};

export default Navbar;
