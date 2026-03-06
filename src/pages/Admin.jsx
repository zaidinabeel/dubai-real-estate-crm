import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Download, Trash2, Users, Settings, Filter, Save } from 'lucide-react';

const Admin = () => {
    const [leads, setLeads] = useState([]);
    const [webhookUrl, setWebhookUrl] = useState('');
    const [isSaved, setIsSaved] = useState(false);
    const [filterStatus, setFilterStatus] = useState('All');

    useEffect(() => {
        // Load leads from localStorage when component mounts
        const savedLeads = JSON.parse(localStorage.getItem('dubai_leads')) || [];
        // Ensure backwards compatibility with old leads
        const retrofittedLeads = savedLeads.map(l => ({
            ...l,
            status: l.status || 'New',
            notes: l.notes || ''
        }));
        setLeads(retrofittedLeads);

        // Load Webhook URL
        const savedWebhook = localStorage.getItem('dubai_crm_webhook') || '';
        setWebhookUrl(savedWebhook);
    }, []);

    const saveLeadsToStorage = (updatedLeads) => {
        setLeads(updatedLeads);
        localStorage.setItem('dubai_leads', JSON.stringify(updatedLeads));
    };

    const handleDelete = (id) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this lead?");
        if (confirmDelete) {
            const updatedLeads = leads.filter(lead => lead.id !== id);
            saveLeadsToStorage(updatedLeads);
        }
    };

    const handleUpdateLead = (id, field, value) => {
        const updatedLeads = leads.map(lead => {
            if (lead.id === id) {
                return { ...lead, [field]: value };
            }
            return lead;
        });
        saveLeadsToStorage(updatedLeads);
    };

    const handleExport = () => {
        if (leads.length === 0) return alert("No leads to export.");

        // Create CSV content
        const headers = ['Name', 'Email', 'Phone', 'Source/Property', 'Date', 'Status', 'Notes'];
        const csvContent = [
            headers.join(','),
            ...leads.map(lead => [
                `"${lead.name}"`,
                `"${lead.email}"`,
                `"${lead.phone}"`,
                `"${lead.source}"`,
                `"${new Date(lead.timestamp).toLocaleDateString()}"`,
                `"${lead.status}"`,
                `"${lead.notes.replace(/"/g, '""')}"` // escape double quotes
            ].join(','))
        ].join('\n');

        // Create a blob and trigger download
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", "dubai_real_estate_crm_export.csv");
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleSaveWebhook = (e) => {
        e.preventDefault();
        localStorage.setItem('dubai_crm_webhook', webhookUrl);
        setIsSaved(true);
        setTimeout(() => setIsSaved(false), 3000);
    };

    const fadeInUp = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

    const filteredLeads = filterStatus === 'All'
        ? leads
        : leads.filter(lead => lead.status === filterStatus);

    const statusColors = {
        'New': '#3b82f6', // blue
        'Contacted': '#f59e0b', // orange
        'Qualified': '#10b981', // green
        'Lost': '#ef4444', // red
        'Won': '#8b5cf6', // purple
    };

    return (
        <div style={{ paddingTop: '100px', minHeight: '100vh', paddingBottom: '4rem', backgroundColor: 'var(--bg-primary)' }}>
            <div className="container" style={{ maxWidth: '1200px' }}>

                {/* CRM Settings Section */}
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={fadeInUp}
                    style={{ backgroundColor: 'var(--bg-secondary)', borderRadius: '8px', border: '1px solid var(--border-color)', padding: '2rem', marginBottom: '3rem' }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                        <Settings className="text-gold" />
                        <h2 style={{ fontSize: '1.5rem', margin: 0 }}>CRM Integration Settings</h2>
                    </div>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
                        Automatically push new leads directly to your client's CRM using a Webhook URL (e.g., from Zapier or Make.com).
                    </p>

                    <form onSubmit={handleSaveWebhook} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                        <div style={{ flex: 1 }}>
                            <input
                                type="url"
                                value={webhookUrl}
                                onChange={(e) => setWebhookUrl(e.target.value)}
                                placeholder="https://hooks.zapier.com/hooks/catch/12345/abcde"
                                className="form-control"
                                style={{ padding: '0.75rem', width: '100%' }}
                            />
                            {isSaved && <span style={{ color: '#25D366', fontSize: '0.875rem', display: 'block', marginTop: '0.5rem' }}>Settings saved automatically.</span>}
                        </div>
                        <button type="submit" className="btn btn-outline" style={{ padding: '0.75rem 1.5rem' }}>Save Webhook</button>
                    </form>
                </motion.div>

                {/* Header */}
                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={fadeInUp}
                    style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}
                >
                    <div>
                        <h1 style={{ fontSize: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Users className="text-gold" /> Internal CRM Pipeline
                        </h1>
                        <p className="subtitle" style={{ margin: 0, marginTop: '0.5rem' }}>Manage, qualify, add notes and track every lead in your pipeline.</p>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'var(--bg-tertiary)', padding: '0.5rem 1rem', borderRadius: '4px', border: '1px solid var(--border-color)' }}>
                            <Filter size={16} className="text-gold" />
                            <select
                                value={filterStatus}
                                onChange={(e) => setFilterStatus(e.target.value)}
                                style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', outline: 'none', fontSize: '0.875rem' }}
                            >
                                <option value="All">All Statuses</option>
                                <option value="New">New</option>
                                <option value="Contacted">Contacted</option>
                                <option value="Qualified">Qualified</option>
                                <option value="Won">Won</option>
                                <option value="Lost">Lost</option>
                            </select>
                        </div>
                        <button onClick={handleExport} className="btn btn-primary" style={{ padding: '0.75rem 1.5rem', fontSize: '0.875rem' }}>
                            <Download size={16} /> Export CSV
                        </button>
                    </div>
                </motion.div>

                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={fadeInUp}
                    style={{ backgroundColor: 'var(--bg-secondary)', borderRadius: '8px', border: '1px solid var(--border-color)', overflow: 'hidden' }}
                >
                    {filteredLeads.length === 0 ? (
                        <div style={{ padding: '4rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                            <h3>No leads found.</h3>
                            <p>Change your filter or wait for new users to fill out the forms on your site.</p>
                        </div>
                    ) : (
                        <div style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                                <thead style={{ backgroundColor: 'var(--bg-tertiary)', borderBottom: '1px solid var(--border-color)' }}>
                                    <tr>
                                        <th style={{ padding: '1rem', fontWeight: 600, color: 'var(--accent-gold)' }}>Contact Info</th>
                                        <th style={{ padding: '1rem', fontWeight: 600, color: 'var(--accent-gold)', width: '200px' }}>Source / Date</th>
                                        <th style={{ padding: '1rem', fontWeight: 600, color: 'var(--accent-gold)', width: '180px' }}>Pipeline Status</th>
                                        <th style={{ padding: '1rem', fontWeight: 600, color: 'var(--accent-gold)' }}>Notes / Context</th>
                                        <th style={{ padding: '1rem', fontWeight: 600, color: 'var(--accent-gold)', width: '60px' }}></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredLeads.map((lead) => (
                                        <tr key={lead.id} style={{ borderBottom: '1px solid var(--bg-primary)', backgroundColor: 'var(--bg-secondary)', verticalAlign: 'top' }}>
                                            <td style={{ padding: '1.5rem 1rem' }}>
                                                <strong style={{ fontSize: '1.125rem', display: 'block', marginBottom: '0.25rem' }}>{lead.name}</strong>
                                                <div style={{ fontSize: '0.875rem' }}>
                                                    <a href={`mailto:${lead.email}`} style={{ color: 'var(--text-primary)', textDecoration: 'none', display: 'block', marginBottom: '0.25rem' }}>{lead.email}</a>
                                                    <a href={`tel:${lead.phone}`} style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>{lead.phone}</a>
                                                </div>
                                            </td>
                                            <td style={{ padding: '1.5rem 1rem' }}>
                                                <span style={{ backgroundColor: 'var(--bg-tertiary)', padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.75rem', border: '1px solid var(--border-color)', display: 'inline-block', marginBottom: '0.5rem', lineHeight: '1.4' }}>
                                                    {lead.source}
                                                </span>
                                                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                                                    {new Date(lead.timestamp).toLocaleDateString()} at {new Date(lead.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </div>
                                            </td>
                                            <td style={{ padding: '1.5rem 1rem' }}>
                                                <select
                                                    value={lead.status}
                                                    onChange={(e) => handleUpdateLead(lead.id, 'status', e.target.value)}
                                                    style={{
                                                        width: '100%',
                                                        padding: '0.5rem',
                                                        borderRadius: '4px',
                                                        backgroundColor: 'var(--bg-tertiary)',
                                                        color: statusColors[lead.status] || 'var(--text-primary)',
                                                        border: `1px solid ${statusColors[lead.status] || 'var(--border-color)'}`,
                                                        fontWeight: 600,
                                                        outline: 'none',
                                                        cursor: 'pointer'
                                                    }}
                                                >
                                                    <option value="New">📥 New</option>
                                                    <option value="Contacted">📞 Contacted</option>
                                                    <option value="Qualified">🔥 Qualified</option>
                                                    <option value="Won">🏆 Won (Closed)</option>
                                                    <option value="Lost">❌ Lost</option>
                                                </select>
                                            </td>
                                            <td style={{ padding: '1.5rem 1rem' }}>
                                                <textarea
                                                    value={lead.notes}
                                                    onChange={(e) => handleUpdateLead(lead.id, 'notes', e.target.value)}
                                                    placeholder="Add notes about budget, timeline, preferences..."
                                                    style={{
                                                        width: '100%',
                                                        minHeight: '80px',
                                                        backgroundColor: 'var(--bg-tertiary)',
                                                        border: '1px solid var(--border-color)',
                                                        color: 'var(--text-primary)',
                                                        padding: '0.75rem',
                                                        borderRadius: '4px',
                                                        fontFamily: 'Inter, sans-serif',
                                                        fontSize: '0.875rem',
                                                        resize: 'vertical',
                                                        outline: 'none'
                                                    }}
                                                    onFocus={(e) => e.target.style.borderColor = 'var(--accent-gold)'}
                                                    onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
                                                />
                                            </td>
                                            <td style={{ padding: '1.5rem 1rem', textAlign: 'center' }}>
                                                <button
                                                    onClick={() => handleDelete(lead.id)}
                                                    style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '0.5rem', opacity: 0.7, transition: 'opacity 0.2s' }}
                                                    onMouseEnter={(e) => e.currentTarget.style.opacity = 1}
                                                    onMouseLeave={(e) => e.currentTarget.style.opacity = 0.7}
                                                    title="Delete Lead"
                                                >
                                                    <Trash2 size={20} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </motion.div>

            </div>
        </div>
    );
};

export default Admin;
