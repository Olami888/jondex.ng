import { Link } from 'react-router-dom';  
import './NavBar.css';  

function NavBar() {
  
  return (
    <nav className="Navbar">
        <h3 className="logo">
          Logo
        </h3>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/portfolio">Portfolio</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/log">Log</Link></li>
        <li> <Link to="/service">Service</Link> </li>
        <li> <Link to="/profile">Profile</Link> </li>
        
      </ul>
    </nav> 





   
  );
}

export default NavBar;