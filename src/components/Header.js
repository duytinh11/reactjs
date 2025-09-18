import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header>
  
      <div className="text-center py-3" style={{ backgroundColor: "#fff" }}>
        <img
          src="/img/logo.png" 
          alt="FPT Aptech Logo"
          className="img-fluid"
          style={{ maxHeight: "120px" }}
        />
      </div>

    
      <Navbar expand="lg" style={{ backgroundColor: "#f15a29" }} variant="dark">
        <Container>
         
          <Navbar.Brand as={Link} to="/" className="fw-bold d-flex align-items-center text-white">
            <i className="bi bi-mortarboard-fill me-2"></i>
            FPT Aptech
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="main-navbar" />

          <Navbar.Collapse id="main-navbar">
            <Nav className="me-auto fw-bold">
              <Nav.Link as={Link} to="/about" className="text-white">About Us</Nav.Link>
              <Nav.Link as={Link} to="/products" className="text-white">Products</Nav.Link>
              <Nav.Link as={Link} to="/booking" className="text-white">Booking</Nav.Link>
              <Nav.Link as={Link} to="/locations" className="text-white">Locations</Nav.Link>
            </Nav>

            <div className="d-flex gap-2">
              <Button
                as={Link}
                to="/signin"
                style={{ backgroundColor: "#fff", color: "#f15a29", border: "none" }}
              >
                Sign In
              </Button>
              <Button
                as={Link}
                to="/signup"
                style={{ border: "1px solid #fff", background: "transparent", color: "#fff" }}
              >
                Sign Up
              </Button>
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>

    
      <div className="w-100">
        <img
          src="/img/baner.png"  
          alt="Banner"
          className="img-fluid w-100"
          style={{ maxHeight: "800px", objectFit: "cover" }}
        />
      </div>
    </header>
  );
}

export default Header;
