import React from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

const Appbar = () => {
  return (
    <Navbar expand="lg" data-bs-theme="dark" style={{ backgroundColor: '#161616', padding: '1.2rem 2rem' }}>
      <Container>
        <Navbar.Brand href="#home" className="fw-bold fs-4 text-white">
          NAGARAJAN
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
          <Nav className="gap-3">
            <Nav.Link href="#about" className="fw-bold">About</Nav.Link>
            <Nav.Link href="#resume" className="fw-bold">Resume</Nav.Link>
             <Nav.Link href="#contact" className="fw-bold">Contact</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Appbar;