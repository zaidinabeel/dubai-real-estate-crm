import React, { useState } from 'react';
import { Building2, TrendingUp, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
    });
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();

        // Save to local storage for Admin Dashboard
        const newLead = {
            ...formData,
            id: Date.now().toString(),
            timestamp: new Date().toISOString(),
            source: 'Home Page - ROI Guide'
        };

        const existingLeads = JSON.parse(localStorage.getItem('dubai_leads')) || [];
        localStorage.setItem('dubai_leads', JSON.stringify([...existingLeads, newLead]));

        // Send to CRM Webhook if configured
        const webhookUrl = localStorage.getItem('dubai_crm_webhook');
        if (webhookUrl) {
            try {
                fetch(webhookUrl, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(newLead)
                }).catch(err => console.error("Webhook POST failed", err));
            } catch (e) {
                console.error("Webhook error", e);
            }
        }

        setIsSubmitted(true);
        setFormData({ name: '', email: '', phone: '' });
        setTimeout(() => setIsSubmitted(false), 5000);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const fadeInUp = {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
    };

    return (
        <>
            {/* Hero Section */}
            <section className="hero">
                <div className="container">
                    <motion.h1
                        className="title-large"
                        initial="hidden"
                        animate="visible"
                        variants={fadeInUp}
                    >
                        Invest in Dubai's <br />
                        <span className="text-gold">Premium Real Estate</span>
                    </motion.h1>

                    <motion.p
                        className="subtitle"
                        initial="hidden"
                        animate="visible"
                        variants={fadeInUp}
                        transition={{ delay: 0.2 }}
                    >
                        Secure high-yield properties, exclusive off-plan projects, and luxury villas. We guide international and local investors through every step of acquiring prime Dubai assets.
                    </motion.p>

                    <motion.div
                        className="hero-actions"
                        initial="hidden"
                        animate="visible"
                        variants={fadeInUp}
                        transition={{ delay: 0.4 }}
                    >
                        <a href="#guide" className="btn btn-primary">
                            Get the 2026 ROI Guide
                        </a>
                        <span style={{ margin: '0 10px' }}></span>
                        <a href="#properties" className="btn btn-outline">
                            View Off-Plan Projects
                        </a>
                    </motion.div>

                    <motion.div
                        className="hero-stats"
                        initial="hidden"
                        animate="visible"
                        variants={staggerContainer}
                    >
                        {[
                            { val: "8-12%", label: "Average Rental Yield" },
                            { val: "0%", label: "Property Tax" },
                            { val: "10 Yr", label: "Golden Visa Eligibility" }
                        ].map((stat, i) => (
                            <motion.div key={i} className="stat-item" variants={fadeInUp}>
                                <h3>{stat.val}</h3>
                                <p>{stat.label}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Value Proposition Section */}
            <section id="properties" className="features-section">
                <div className="container">
                    <motion.h2
                        className="section-title text-center"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={fadeInUp}
                    >
                        Why Buy Property in Dubai?
                    </motion.h2>

                    <motion.div
                        className="features-grid"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        variants={staggerContainer}
                    >
                        <motion.div className="feature-card" variants={fadeInUp}>
                            <TrendingUp size={48} className="feature-icon" />
                            <h3>High Resale Value & ROI</h3>
                            <p>Dubai's booming population and strategic location guarantee consistent capital appreciation. Off-plan properties specifically offer exceptional resale value before handover.</p>
                        </motion.div>
                        <motion.div className="feature-card" variants={fadeInUp}>
                            <Building2 size={48} className="feature-icon" />
                            <h3>Thriving Rental Market</h3>
                            <p>Is the rental business good in Dubai? Yes. With a massive influx of expats and zero income tax, landlords enjoy some of the highest rental yields globally.</p>
                        </motion.div>
                        <motion.div className="feature-card" variants={fadeInUp}>
                            <ShieldCheck size={48} className="feature-icon" />
                            <h3>Safe & Transparent</h3>
                            <p>Regulated by the Dubai Land Department (DLD), the real estate market offers robust protection for buyers, ensuring a secure investment environment.</p>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Lead Magnet Section */}
            <section id="guide" className="lead-section">
                <div className="container">
                    <motion.div
                        className="lead-container"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={fadeInUp}
                    >
                        <div className="lead-content">
                            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', fontFamily: 'Playfair Display, serif' }}>
                                Exclusive 2026 <span className="text-gold">ROI Guide</span>
                            </h2>
                            <p className="subtitle" style={{ marginLeft: 0, textAlign: 'left' }}>
                                Navigating Dubai's real estate market requires insider knowledge. Download our comprehensive guide to uncover the best communities and hidden gems for maximum returns.
                            </p>

                            <ul>
                                <li><CheckCircle2 /> <span>Top 5 High-Yield Yield Communities in 2026</span></li>
                                <li><CheckCircle2 /> <span>Off-Plan vs Ready Properties analysis</span></li>
                                <li><CheckCircle2 /> <span>Step-by-step Golden Visa requirements</span></li>
                                <li><CheckCircle2 /> <span>Complete guide to navigating the DLD process</span></li>
                            </ul>
                        </div>

                        <div className="lead-form-wrapper">
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>Request Your Free Guide</h3>
                            <form onSubmit={handleSubmit}>
                                <div className="form-group">
                                    <label htmlFor="name">Full Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        className="form-control"
                                        placeholder="Enter your name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="email">Email Address</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        className="form-control"
                                        placeholder="Enter your email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="phone">Phone Number (with code)</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        className="form-control"
                                        placeholder="+971 50 123 4567"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                                    Download Now <ArrowRight size={18} />
                                </button>

                                {isSubmitted && (
                                    <div className="form-submit-msg">
                                        Success! Check your email for the ROI guide. Our team will be in touch shortly.
                                    </div>
                                )}
                            </form>
                        </div>
                    </motion.div>
                </div>
            </section>
        </>
    );
};

export default Home;
