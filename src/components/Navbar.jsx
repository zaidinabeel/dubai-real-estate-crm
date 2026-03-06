import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Building2, Menu, X } from 'lucide-react';

const Navbar = () => {
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);
    const closeMenu = () => setIsOpen(false);

    return (
        <nav className="navbar">
            <div className="container nav-container">
                <Link to="/" className="nav-logo" onClick={closeMenu}>
                    <Building2 className="text-gold" size={28} />
                    <span>Dubai Real Estate</span>
                </Link>

                {/* Desktop Menu */}
                <div className="nav-links desktop-only">
                    <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link>
                    <Link to="/off-plan" className={location.pathname === '/off-plan' ? 'active' : ''}>Off-Plan Projects</Link>
                    <Link to="/calculator" className={location.pathname === '/calculator' ? 'active' : ''}>ROI Calculator</Link>
                    <Link to="/insights" className={location.pathname === '/insights' ? 'active' : ''}>Market Insights</Link>
                    <Link to="/readme" className={location.pathname === '/readme' ? 'active' : ''}>Playbook</Link>
                </div>

                {/* Mobile Hamburger Icon */}
                <div className="mobile-menu-toggle" onClick={toggleMenu}>
                    {isOpen ? <X size={28} className="text-gold" /> : <Menu size={28} className="text-gold" />}
                </div>
            </div>

            {/* Mobile Dropdown Menu */}
            {isOpen && (
                <div className="mobile-nav-menu">
                    <Link to="/" className={location.pathname === '/' ? 'active' : ''} onClick={closeMenu}>Home</Link>
                    <Link to="/off-plan" className={location.pathname === '/off-plan' ? 'active' : ''} onClick={closeMenu}>Off-Plan Projects</Link>
                    <Link to="/calculator" className={location.pathname === '/calculator' ? 'active' : ''} onClick={closeMenu}>ROI Calculator</Link>
                    <Link to="/insights" className={location.pathname === '/insights' ? 'active' : ''} onClick={closeMenu}>Market Insights</Link>
                    <Link to="/readme" className={location.pathname === '/readme' ? 'active' : ''} onClick={closeMenu}>Playbook</Link>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
