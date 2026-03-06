import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, TrendingUp, DollarSign } from 'lucide-react';

const Insights = () => {
    const articles = [
        {
            id: 1,
            title: "Is the Rental Business Good in Dubai in 2026? A Complete Analysis",
            category: "Rental Yields",
            icon: <TrendingUp className="text-gold" size={32} />,
            content: "Dubai’s rental market continues to break records. With a massive influx of expatriates and zero income tax, landlords are seeing gross yields between 8% to 12% depending on the community. Popular areas like JVT and Arjan are offering some of the highest ROIs for short-term and long-term letting.",
            date: "March 10, 2026"
        },
        {
            id: 2,
            title: "The Truth About Property Resale Value in Dubai",
            category: "Market Trends",
            icon: <DollarSign className="text-gold" size={32} />,
            content: "Capital appreciation in Dubai is highly dependent on timing and location. Off-plan properties purchased at the initial launch price often see a 15-25% increase in resale value by the time of handover. Communities fully established by master developers (like Emaar and Nakheel) retain value exceptionally well over the decade.",
            date: "March 5, 2026"
        },
        {
            id: 3,
            title: "How to Secure Your 10-Year UAE Golden Visa Through Real Estate",
            category: "Immigration Options",
            icon: <BookOpen className="text-gold" size={32} />,
            content: "The UAE Golden Visa is a massive draw for international investors. Purchasing a property valued at AED 2 Million (approx. $545,000 USD) or more immediately qualifies you, your spouse, and your dependents for a 10-year residency visa, even if the property is bought on a mortgage or is currently off-plan.",
            date: "February 28, 2026"
        }
    ];

    const fadeInUp = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
    };

    return (
        <div style={{ paddingTop: '100px', minHeight: '100vh', paddingBottom: '4rem' }}>
            <div className="container">

                <motion.div
                    className="text-center"
                    style={{ marginBottom: '4rem' }}
                    initial="hidden"
                    animate="visible"
                    variants={fadeInUp}
                >
                    <h1 className="title-large text-gold">Market Insights</h1>
                    <p className="subtitle">Data-driven analysis and SEO-optimized answers to the most common questions regarding Dubai Real Estate investment.</p>
                </motion.div>

                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={staggerContainer}
                    style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '3rem', maxWidth: '800px', margin: '0 auto' }}
                >
                    {articles.map((article) => (
                        <motion.article
                            key={article.id}
                            variants={fadeInUp}
                            style={{
                                backgroundColor: 'var(--bg-secondary)',
                                borderRadius: '12px',
                                border: '1px solid var(--border-color)',
                                padding: '3rem',
                                transition: 'transform 0.3s ease',
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                                {article.icon}
                                <div>
                                    <span style={{ fontSize: '0.875rem', color: 'var(--accent-gold)', textTransform: 'uppercase', letterSpacing: '1px' }}>{article.category}</span>
                                    <span style={{ display: 'block', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{article.date}</span>
                                </div>
                            </div>

                            <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem', lineHeight: '1.3' }}>{article.title}</h2>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem', lineHeight: '1.8', marginBottom: '2rem' }}>
                                {article.content}
                            </p>

                            <button className="btn btn-outline" style={{ padding: '0.75rem 1.5rem' }}>Read Full Report</button>
                        </motion.article>
                    ))}
                </motion.div>

                {/* SEO Catch-All Lead Magnet */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                    style={{ marginTop: '5rem', backgroundColor: 'var(--bg-tertiary)', padding: '4rem 2rem', borderRadius: '12px', textAlign: 'center', border: '1px solid var(--accent-gold)' }}
                >
                    <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Looking for Specific Property Data?</h3>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
                        Our team provides custom comparative market analyses (CMA) for any community in Dubai entirely free of charge.
                    </p>
                    <a href="/#guide" className="btn btn-primary">Request Custom ROI Report</a>
                </motion.div>

            </div>
        </div>
    );
};

export default Insights;
