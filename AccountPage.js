import React, { useState } from 'react';
import { Link } from 'react-router-dom'; // Import Link from react-router-dom
import '../style.css';
import accountImage from '../Images/image1.png'; // Import image from src folder

function AccountPage() {
    const [isLogin, setIsLogin] = useState(true);

    return (
        <div className="account-page">
            <div className="container">
                <div className="row">
                    <div className="col-2">
                        <img src={accountImage} alt="Account" width="100%" />
                    </div>
                    <div className="col-2">
                        <div className="form-container">
                            <div className="form-btn">
                                <span onClick={() => setIsLogin(true)}>Login</span>
                                <span onClick={() => setIsLogin(false)}>Register</span>
                                <hr id="Indicator" style={{ transform: isLogin ? 'translateX(0px)' : 'translateX(100px)' }} />
                            </div>
                            {isLogin ? (
                                <form>
                                    <input type="text" placeholder="Username" />
                                    <input type="password" placeholder="Password" />
                                    <button type="submit" className="btn">Login</button>
                                    <a href="/">Forgot password</a>
                                </form>
                            ) : (
                                <form>
                                    <input type="text" placeholder="Username" />
                                    <input type="email" placeholder="Email" />
                                    <input type="password" placeholder="Password" />
                                    <button type="submit" className="btn">Register</button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
                {/* Navigation Links */}
                <div className="navigation-links">
                    <Link to="/">Go to Home</Link>
                    <Link to="/shop">Go to Shop</Link>
                </div>
            </div>
        </div>
    );
}

export default AccountPage;
