import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, MapPin, HandCoins, ArrowRight, Check, X } from 'lucide-react';

const OffPlan = () => {
    const [activeForm, setActiveForm] = useState(null);

    const properties = [
        {
            id: 1,
            name: "The Oasis by Emaar",
            developer: "Emaar Properties",
            location: "Dubailand",
            price: "From AED 8.1M",
            roi: "8-10% Projected ROI",
            handover: "Q4 2028",
            type: "4-5 Bedroom Luxury Mansions",
            image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
            description: "Dubai's most exclusive master-community featuring sweeping waterways and ultra-luxury mansions."
        },
        {
            id: 2,
            name: "DAMAC Hills 3 (The Farmhouses)",
            developer: "DAMAC Properties",
            location: "DAMAC Hills 3",
            price: "From AED 6.2M",
            roi: "9% Projected ROI",
            handover: "Q1 2026",
            type: "5-6 Bedroom European Farmhouses",
            image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
            description: "Escape the city in these massive European and North American style farmhouses surrounded by nature."
        },
        {
            id: 3,
            name: "Como Residences",
            developer: "Nakheel",
            location: "Palm Jumeirah",
            price: "From AED 21M",
            roi: "High Capital Appreciation",
            handover: "Q3 2027",
            type: "Sky Penthouses & Apartments",
            image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
            description: "The tallest tower on Palm Jumeirah offering 360-degree views of the Arabian Gulf and Dubai Skyline."
        },
        {
            id: 4,
            name: "South Bay",
            developer: "Dubai South",
            location: "Dubai South (Near DWC)",
            price: "From AED 3.2M",
            roi: "10-12% Projected ROI",
            handover: "Q4 2025",
            type: "3-5 Bedroom Townhouses",
            image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
            description: "The highest appreciating master-community in Dubai, located minutes from the expanding Al Maktoum Airport."
        },
        {
            id: 5,
            name: "Safa Two",
            developer: "De Grisogono x DAMAC",
            location: "Sheikh Zayed Road",
            price: "From AED 2.5M",
            roi: "8% Projected ROI",
            handover: "Q2 2026",
            type: "1-3 Bedroom Luxury Apartments",
            image: "https://images.unsplash.com/photo-1549887552-cb1071d3e5ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
            description: "A branded architectural masterpiece featuring deep jewel tones, suspended pools, and prime SZR access."
        },
        {
            id: 6,
            name: "Emaar Beachfront (Bayview)",
            developer: "Emaar Properties",
            location: "Dubai Harbour",
            price: "From AED 3.3M",
            roi: "High Rental Demand",
            handover: "Q3 2027",
            type: "1-4 Bedroom Waterfront Apartments",
            image: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
            description: "Private beach access, pristine marina views, and world-class resort amenities in Dubai's premier coastal community."
        }
    ];

    const handleRegister = (e, property) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const newLead = {
            id: Date.now().toString(),
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            source: `Off-Plan: ${property.name}`,
            status: 'New',
            notes: `Interested in ${property.type} at ${property.location}. Price tier: ${property.price}.`,
            timestamp: new Date().toISOString()
        };

        const existingLeads = JSON.parse(localStorage.getItem('dubai_leads')) || [];
        localStorage.setItem('dubai_leads', JSON.stringify([...existingLeads, newLead]));

        // Send to CRM Webhook if configured
        const webhookUrl = localStorage.getItem('dubai_crm_webhook');
        if (webhookUrl) {
            try {
                fetch(webhookUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(newLead)
                }).catch(err => console.error("Webhook POST failed", err));
            } catch (e) {
                console.error("Webhook error", e);
            }
        }

        alert(`Success! We've received your details for ${property?.name}. Our team will contact you shortly.`);
        setActiveForm(null);
    };

    const fadeInUp = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
    };

    return (
        <div style={{ paddingTop: '100px', minHeight: '100vh', paddingBottom: '4rem' }}>
            <div className="container">

                <motion.div
                    className="text-center section-header"
                    initial="hidden"
                    animate="visible"
                    variants={fadeInUp}
                >
                    <h1 className="title-large text-gold">Exclusive Off-Plan Projects</h1>
                    <p className="subtitle mx-auto">
                        Secure premium properties directly from Dubai's master developers before handover. Take advantage of 1% monthly payment plans and massive capital appreciation.
                    </p>
                </motion.div>

                <motion.div
                    className="property-grid"
                    initial="hidden"
                    animate="visible"
                    variants={staggerContainer}
                >
                    {properties.map((property) => (
                        <motion.div key={property.id} variants={fadeInUp} className="property-card">
                            <div className="property-image-wrapper">
                                <img src={property.image} alt={property.name} className="property-image" />
                                <div className="property-badge">{property.developer}</div>
                            </div>

                            <div className="property-content">
                                <h3 className="property-title">{property.name}</h3>

                                <div className="property-info-row">
                                    <span className="property-info-item"><MapPin size={16} className="text-gold" /> {property.location}</span>
                                    <span className="property-info-item"><Building2 size={16} className="text-gold" /> {property.type}</span>
                                </div>

                                <p className="property-description">{property.description}</p>

                                <div className="property-stats">
                                    <div className="stat-box">
                                        <span className="stat-label">Starting Price</span>
                                        <strong className="stat-value text-gold">{property.price}</strong>
                                    </div>
                                    <div className="stat-box">
                                        <span className="stat-label">Handover</span>
                                        <strong className="stat-value">{property.handover}</strong>
                                    </div>
                                    <div className="stat-box">
                                        <span className="stat-label">Highlights</span>
                                        <strong className="stat-value text-gold" style={{ fontSize: '0.875rem' }}>{property.roi}</strong>
                                    </div>
                                </div>

                                <div style={{ marginTop: '2rem' }}>
                                    {activeForm === property.id ? (
                                        <motion.div
                                            className="inline-form-container"
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            exit={{ opacity: 0, height: 0 }}
                                        >
                                            <div className="form-header">
                                                <span style={{ fontSize: '0.875rem', fontWeight: '600' }}>Request Details: {property.name}</span>
                                                <button onClick={() => setActiveForm(null)} className="btn-close"><X size={20} /></button>
                                            </div>
                                            <form onSubmit={(e) => handleRegister(e, property)} className="inline-form">
                                                <input type="text" name="name" placeholder="Full Name" required className="form-control" />
                                                <input type="email" name="email" placeholder="Email Address" required className="form-control" />
                                                <input type="tel" name="phone" placeholder="Phone Number" required className="form-control" />
                                                <button type="submit" className="btn btn-primary w-full" style={{ padding: '0.75rem' }}>Submit Details <Check size={18} /></button>
                                            </form>
                                        </motion.div>
                                    ) : (
                                        <button onClick={() => setActiveForm(property.id)} className="btn btn-outline w-full" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}>
                                            Register Interest <ArrowRight size={18} />
                                        </button>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

            </div>
        </div>
    );
};

export default OffPlan;
