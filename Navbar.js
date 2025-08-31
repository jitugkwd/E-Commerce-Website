import React, { useState } from 'react';
import '../style.css';

// Import images from the src folder
import logoImage from '../Images/logo.png';
import cartImage from '../Images/cart.png';
import menuImage from '../Images/menu.png';

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
    };

    return (
        <div className="container">
            <div className="navbar">
                <div className="logo">
                    <a href="/"><img src={logoImage} alt="Logo" width="125px" /></a>
                </div>
                <nav>
                    <ul id="MenuItems" style={{ maxHeight: menuOpen ? "200px" : "0px" }}>
                        <li><a href="/">Home</a></li>
                        <li><a href="/product-details">Product</a></li>
                        <li><a href="/">About</a></li>
                        <li><a href="/">Contact</a></li>
                        <li><a href="/account">Account</a></li>
                    </ul>
                </nav>
                <a href="/account"><img src={cartImage} alt="Cart" width="30px" height="30px" /></a>
                <img src={menuImage} className="menu-icon" alt="Menu Icon" onClick={toggleMenu} />
            </div>
        </div>
    );
}

export default Navbar;
