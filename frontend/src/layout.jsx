import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link,Outlet } from 'react-router-dom';
import { FaShoppingCart } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
const Layout = ()=>{
    const navigate = useNavigate();
     const cartItems = useSelector((state) => state.items);
    const nav = ()=>{
        navigate('/cart')
    }
    return(
        <>
        <Navbar bg="dark" data-bs-theme="dark" style={{position:'fixed',top:0,zIndex:100,width:'100%'}}>   
        <Container>
          <Navbar.Brand href="#home">Navbar</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link as={Link} to="home">Home</Nav.Link>
            <Nav.Link as={Link} to="upload">Upload</Nav.Link>
            <Nav.Link as={Link} to="login">Login</Nav.Link>
            <Nav.Link as={Link} to="cart"><FaShoppingCart size={25}    onClick={nav}         /></Nav.Link> 
            {/* <span className='circle'>{cartItems.length}</span> */}

           
          </Nav>
        </Container>
      </Navbar>
    <Outlet/>
     
     <footer className='footer'>
        <h1>www.Footer.com</h1>

     </footer>
        
        
        </>
    )
}
export default Layout;