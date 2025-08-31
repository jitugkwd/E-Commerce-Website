import React from 'react';
import '../style.css';

import playStoreImage from '../Images/play-store.png';
import appStoreImage from '../Images/app-store.png';
import logoWhiteImage from '../Images/logo-white.png';

function Footer() {
    return (
        <div className="footer">
            <div className="container">
                <div className="row">
                    <div className="footer-col-1">
                        <h3>Download Our App</h3>
                        <p>Download App for Android and iOS mobile phones.</p>
                        <div className="app-logo">
                            <img src={playStoreImage} alt="Play Store" />
                            <img src={appStoreImage} alt="App Store" />
                        </div>
                    </div>
                    <div className="footer-col-2">
                        <img src={logoWhiteImage} alt="Logo" />
                        <p>Our Purpose Is To Sustainably Make the Pleasure and Benefits of Sports Accessible to Many.</p>
                    </div>
                    <div className="footer-col-3">
                        <h3>Useful Links</h3>
                        <ul>
                            <li>Coupons</li>
                            <li>Blog post</li>
                            <li>Return Policy</li>
                            <li>Join Affiliate</li>
                        </ul>
                    </div>
                    <div className="footer-col-4">
                        <h3>Follow Us</h3>
                        <ul>
                            <li>Facebook</li>
                            <li>Twitter</li>
                            <li>Instagram</li>
                            <li>YouTube</li>
                        </ul>
                    </div>
                </div>
                <p className="Copyright">Copyright 2023 - Easy Tutorials</p>
            </div>
        </div>
    );
}

export default Footer;
