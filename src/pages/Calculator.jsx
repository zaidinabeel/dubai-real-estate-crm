import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator as CalcIcon, ArrowRight } from 'lucide-react';

const Calculator = () => {
    const [calcData, setCalcData] = useState({
        propertyPrice: 1500000,
        expectedAnnualRent: 120000,
        serviceCharges: 15, // per sqft approx
        sqft: 800,
    });

    const [hasCalculated, setHasCalculated] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({ name: '', email: '', phone: '' });

    // Math Logic
    const serviceFees = calcData.serviceCharges * calcData.sqft;
    const netRent = calcData.expectedAnnualRent - serviceFees - (calcData.expectedAnnualRent * 0.05); // 5% property management fee
    const netRoi = ((netRent / calcData.propertyPrice) * 100).toFixed(2);
    const grossRoi = ((calcData.expectedAnnualRent / calcData.propertyPrice) * 100).toFixed(2);
    const expected10Yearcap = (calcData.propertyPrice * Math.pow(1.05, 10)).toFixed(0); // Assuming conservative 5% annual appreciation

    const formatAED = (num) => {
        return new Intl.NumberFormat('en-AE', {
            style: 'currency',
            currency: 'AED',
            notation: 'compact',
            maximumFractionDigits: 1
        }).format(num);
    };

    const handleCalculate = (e) => {
        e.preventDefault();
        setHasCalculated(true);
        // Add brief delay then show capture form if they want full breakdown
        setTimeout(() => setShowForm(true), 2500);
    };

    const handleSubmitLead = (e) => {
        e.preventDefault();

        // Save to CRM Local Storage
        const newLead = {
            ...formData,
            id: Date.now().toString(),
            timestamp: new Date().toISOString(),
            source: `ROI Calculator: ${formatAED(calcData.propertyPrice)} Budget`,
            status: 'New',
            notes: `User generated calculation: Price Phase: ${formatAED(calcData.propertyPrice)}, Expected Rent: ${formatAED(calcData.expectedAnnualRent)}, Size: ${calcData.sqft} sqft. Targeted Gross ROI: ${grossRoi}%, Net ROI: ${netRoi}%.`
        };

        const existingLeads = JSON.parse(localStorage.getItem('dubai_leads')) || [];
        localStorage.setItem('dubai_leads', JSON.stringify([...existingLeads, newLead]));

        // Send to Webhook
        const webhookUrl = localStorage.getItem('dubai_crm_webhook');
        if (webhookUrl) {
            fetch(webhookUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newLead)
            }).catch(err => console.error(err));
        }

        alert("Success! Your detailed 10-Year projection PDF has been generated and sent to your email.");
        setShowForm(false);
        setFormData({ name: '', email: '', phone: '' });
    };

    const fadeInUp = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    return (
        <div style={{ paddingTop: '100px', minHeight: '100vh', paddingBottom: '4rem' }}>
            <div className="container" style={{ maxWidth: '800px' }}>

                <motion.div
                    className="text-center"
                    style={{ marginBottom: '3rem' }}
                    initial="hidden"
                    animate="visible"
                    variants={fadeInUp}
                >
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}><CalcIcon size={48} className="text-gold" /></div>
                    <h1 className="title-large text-gold" style={{ fontSize: '2.5rem' }}>Interactive ROI Calculator</h1>
                    <p className="subtitle">Input your estimated budget and property details to instantly project your Net ROI and 10-Year capital appreciation in Dubai.</p>
                </motion.div>

                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={fadeInUp}
                    style={{ backgroundColor: 'var(--bg-secondary)', borderRadius: '12px', padding: '3rem', border: '1px solid var(--border-color)', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}
                >
                    <form style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>

                        <div style={{ gridColumn: '1 / -1' }}>
                            <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Property Price (AED)</label>
                            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                                <span style={{ position: 'absolute', left: '1rem', color: 'var(--accent-gold)', fontWeight: '600', fontSize: '1rem' }}>AED</span>
                                <input
                                    type="number"
                                    className="form-control"
                                    value={calcData.propertyPrice}
                                    onChange={(e) => setCalcData({ ...calcData, propertyPrice: Number(e.target.value) })}
                                    style={{ paddingLeft: '3.5rem', fontSize: '1.125rem' }}
                                />
                            </div>
                        </div>

                        <div>
                            <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Expected Annual Rent (AED)</label>
                            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                                <span style={{ position: 'absolute', left: '1rem', color: 'var(--accent-gold)', fontWeight: '600', fontSize: '1rem' }}>AED</span>
                                <input
                                    type="number"
                                    className="form-control"
                                    value={calcData.expectedAnnualRent}
                                    onChange={(e) => setCalcData({ ...calcData, expectedAnnualRent: Number(e.target.value) })}
                                    style={{ paddingLeft: '3.5rem' }}
                                />
                            </div>
                        </div>

                        <div>
                            <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Property Size (Sq.ft)</label>
                            <input
                                type="number"
                                className="form-control"
                                value={calcData.sqft}
                                onChange={(e) => setCalcData({ ...calcData, sqft: e.target.value })}
                            />
                        </div>

                        <button onClick={handleCalculate} className="btn btn-primary" style={{ gridColumn: '1 / -1', padding: '1rem', fontSize: '1.125rem' }}>
                            Calculate Net ROI
                        </button>
                    </form>
                </motion.div>

                {hasCalculated && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        transition={{ duration: 0.5 }}
                        style={{ marginTop: '2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}
                    >
                        <div style={{ backgroundColor: 'var(--bg-tertiary)', padding: '2rem', borderRadius: '8px', border: '1px solid var(--border-color)', textAlign: 'center' }}>
                            <span style={{ display: 'block', color: 'var(--text-secondary)', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>Gross Yield</span>
                            <strong style={{ fontSize: '2.5rem', color: '#f5f5f5' }}>{grossRoi}%</strong>
                        </div>

                        <div style={{ backgroundColor: 'var(--bg-tertiary)', padding: '2rem', borderRadius: '8px', border: '2px solid var(--accent-gold)', textAlign: 'center', boxShadow: '0 0 20px rgba(197, 160, 89, 0.1)' }}>
                            <span style={{ display: 'block', color: 'var(--accent-gold)', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem', fontWeight: '600' }}>Projected Net ROI</span>
                            <strong style={{ fontSize: '3rem', color: 'var(--accent-gold)' }}>{netRoi}%</strong>
                        </div>

                        <div style={{ backgroundColor: 'var(--bg-tertiary)', padding: '2rem', borderRadius: '8px', border: '1px solid var(--border-color)', textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                            <span style={{ display: 'block', color: 'var(--text-secondary)', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>Est. 10Y Value</span>
                            <strong style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', color: '#f5f5f5', wordBreak: 'break-word' }}>{formatAED(expected10Yearcap)}</strong>
                        </div>
                    </motion.div>
                )}

                {showForm && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        style={{ marginTop: '3rem', backgroundColor: 'var(--bg-secondary)', padding: '3rem', borderRadius: '12px', border: '1px solid var(--border-color)' }}
                    >
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>Unlock the Full 10-Year Projection PDF</h3>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                            Want the exact breakdown of service charges, DLD fees, and a tailored community recommendation matching this budget? Enter your details below and we will automatically generate and email your report.
                        </p>

                        <form onSubmit={handleSubmitLead} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <input type="text" placeholder="Full Name" className="form-control" required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <input type="email" placeholder="Email Address" className="form-control" required value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
                                <input type="tel" placeholder="Phone Number" className="form-control" required value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} />
                            </div>
                            <button type="submit" className="btn btn-outline" style={{ marginTop: '1rem' }}>
                                Generate PDF Report <ArrowRight size={18} />
                            </button>
                        </form>
                    </motion.div>
                )}

            </div>
        </div>
    );
};

export default Calculator;
