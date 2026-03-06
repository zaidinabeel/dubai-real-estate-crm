import React from 'react';
import { MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                    <MapPin className="text-gold" size={20} />
                    <h2 style={{ fontFamily: 'Playfair Display', margin: 0, color: '#f5f5f5', fontSize: '1.5rem' }}>Dubai Real Estate Advisors</h2>
                </div>
                <p>© 2026 Dubai Real Estate Leads. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
