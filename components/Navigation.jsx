import React from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { useNavigate } from "react-router";

const Navigation = () => {
  const navigate = useNavigate();

  return (
    <Navbar
      collapseOnSelect
      expand="lg"
      style={{ backgroundColor: "skyblue" }}
      data-bs-theme="light"
    >
      <Container>
        <Navbar.Brand
          onClick={() => navigate("/home")}
          style={{ cursor: "pointer" }}
        >
          Recipe Finder
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link onClick={() => navigate("/home")}>Home</Nav.Link>
            <Nav.Link onClick={() => navigate("/user")}>User</Nav.Link>
            <Nav.Link onClick={() => navigate("/recipe")}>Recipe</Nav.Link>
            <Nav.Link onClick={() => navigate("/ingredient")}>
              Ingredient
            </Nav.Link>
            <Nav.Link onClick={() => navigate("/step")}>Step</Nav.Link>
            <Nav.Link onClick={() => navigate("/favorite")}>Favorite</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navigation;
