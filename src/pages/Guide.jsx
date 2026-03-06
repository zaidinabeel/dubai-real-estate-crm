import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Target, MousePointer2 } from 'lucide-react';

const Guide = () => {
    const fadeInUp = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

    return (
        <div style={{ paddingTop: '100px', minHeight: '100vh', paddingBottom: '4rem', backgroundColor: 'var(--bg-primary)' }}>
            <div className="container" style={{ maxWidth: '900px' }}>

                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={fadeInUp}
                    style={{ marginBottom: '3rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '2rem' }}
                >
                    <h1 className="title-large" style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '2.5rem' }}>
                        <Rocket className="text-gold" size={40} /> Internal Growth & Ads Guide
                    </h1>
                    <p className="subtitle" style={{ margin: 0, marginTop: '1rem', maxWidth: '100%' }}>
                        This page is strictly for internal use. This is the master playbook on how to set up highly profitable Facebook, Instagram, and Google Ads to drive traffic to this website.
                    </p>
                </motion.div>

                <div className="markdown-content">
                    <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="guide-section">
                        <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--accent-gold)' }}>
                            <Target size={28} /> 1. Meta (Facebook & Instagram) Ads Setup
                        </h2>
                        <p>Meta ads are heavily visual and interruptive. You are showing them beautiful off-plan properties while they are scrolling their feed.</p>

                        <div className="steps-box">
                            <h3>Campaign Architecture</h3>
                            <ul>
                                <li><strong>Campaign Objective:</strong> "Leads" or "Sales" (optimized for Conversions).</li>
                                <li><strong>Tracking:</strong> Install the Meta Pixel on this React app and set the "Lead" event to trigger when the `handleRegister` or `handleSubmit` functions succeed.</li>
                                <li><strong>Audience Targeting:</strong> Expats living in Europe, UK, Russia, or the GCC. Age 35-65. Interests: "Real Estate Investing", "Luxury Real Estate", "Dubai", "Entrepreneurship".</li>
                                <li><strong>Creative (The Ad):</strong> High-quality, aesthetic renders of Dubai properties. Use carousel ads showing the exterior, interior, and the 8% ROI stat.</li>
                                <li><strong>Destination URL:</strong> Send traffic directly to `https://your-domain.com/off-plan` or `https://your-domain.com`.</li>
                            </ul>
                        </div>
                    </motion.div>

                    <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="guide-section" style={{ marginTop: '4rem' }}>
                        <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--accent-gold)' }}>
                            <MousePointer2 size={28} /> 2. Google Search Ads Setup
                        </h2>
                        <p>Google Ads capture high-intent users actively typing in "Buy property in Dubai". They are more expensive per click but have an exponentially higher closing rate.</p>

                        <div className="steps-box">
                            <h3>Campaign Architecture</h3>
                            <ul>
                                <li><strong>Campaign Type:</strong> Google Search (No Display Network, it wastes money).</li>
                                <li><strong>Keyword Strategy (Exact & Phrase Match):</strong>
                                    <ul style={{ marginTop: '0.5rem', marginBottom: '0.5rem' }}>
                                        <li><code>"Buy off plan property dubai"</code></li>
                                        <li><code>"Dubai real estate investment"</code></li>
                                        <li><code>"Best ROI properties Dubai"</code></li>
                                    </ul>
                                </li>
                                <li><strong>Negative Keywords:</strong> Exclude words like "cheap", "rent", "jobs in dubai", "free" so you don't pay for broke traffic.</li>
                                <li><strong>Ad Copy:</strong> Headline 1: "Invest in Dubai Real Estate". Headline 2: "Get Up To 10% ROI". Description: "Secure premium off-plan properties with flexible payment plans. Download our Free 2026 Guide today."</li>
                                <li><strong>Destination URL:</strong> Send traffic to `https://your-domain.com/insights` or your main landing page.</li>
                            </ul>
                        </div>
                    </motion.div>

                    <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="guide-section" style={{ marginTop: '4rem' }}>
                        <h2 style={{ color: 'var(--accent-gold)' }}>3. Understanding The Funnel Mechanics</h2>
                        <p>Traffic is only one part of the equation. Here is what happens when campaigns go live:</p>
                        <ol className="numbered-list">
                            <li><strong>Impressions:</strong> User sees your ad on Instagram.</li>
                            <li><strong>Click:</strong> User is intrigued by the luxury property and clicks the link.</li>
                            <li><strong>Landing Page:</strong> User lands on your beautifully designed, fast Next.js/React website (which immediately builds trust).</li>
                            <li><strong>Conversion:</strong> User wants the "ROI Guide" or floorplans, so they submit their Name, Email, and Phone.</li>
                            <li><strong>Automation:</strong> Your React app saves the lead to your `/admin` dashboard and instantly Webhooks it to Zapier.</li>
                            <li><strong>Monetization:</strong> Zapier pushes the lead into your Broker's CRM within 2 seconds. The Broker calls them. When they buy, you earn your 20% commission split.</li>
                        </ol>
                    </motion.div>
                </div>

            </div>
        </div>
    );
};

export default Guide;
