const stats = [
    { label: "Today's Appointments", value: 8, color: '#0ea5e9' },
    { label: "This Week", value: 34, color: '#6366f1' },
    { label: "Total Patients", value: 128, color: '#22c55e' },
    { label: "Pending Reports", value: 5, color: '#f59e0b' },
]

const recentPatients = [
    { name: "Ravi Kumar", time: "10:00 AM", type: "General Checkup", status: "Completed" },
    { name: "Meena Shah", time: "11:30 AM", type: "Follow Up", status: "Upcoming" },
    { name: "Arjun Reddy", time: "02:00 PM", type: "Consultation", status: "Upcoming" },
]

const notifications = [
    "Meena Shah's lab results are ready",
    "New appointment request from Suresh Babu",
    "Arjun Reddy follow-up due tomorrow",
]

export default function Dashboard() {
    return (
        <div style={{ padding: '30px', fontFamily: 'sans-serif', background: '#f1f5f9', minHeight: '100vh' }}>

            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                <div>
                    <h1 style={{ color: '#0ea5e9', margin: 0 }}>Good Morning, Dr. Anand 👋</h1>
                    <p style={{ color: '#64748b', margin: '5px 0 0' }}>Sunday, April 19, 2026</p>
                </div>
                <div style={{ background: '#0ea5e9', color: 'white', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer' }}>
                    View Full Schedule
                </div>
            </div>

            {/* Stats Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '30px' }}>
                {stats.map(s => (
                    <div key={s.label} style={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 1px 4px #e2e8f0', borderTop: `4px solid ${s.color}` }}>
                        <p style={{ color: '#64748b', margin: '0 0 8px', fontSize: '14px' }}>{s.label}</p>
                        <h2 style={{ color: s.color, margin: 0, fontSize: '32px' }}>{s.value}</h2>
                    </div>
                ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>

                {/* Recent Patients */}
                <div style={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 1px 4px #e2e8f0' }}>
                    <h3 style={{ color: '#334155', marginBottom: '15px' }}>Today's Patients</h3>
                    {recentPatients.map((p, i) => (
                        <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #f1f5f9' }}>
                            <div>
                                <p style={{ margin: 0, fontWeight: '600', color: '#1e293b' }}>{p.name}</p>
                                <p style={{ margin: '3px 0 0', fontSize: '13px', color: '#64748b' }}>{p.time} · {p.type}</p>
                            </div>
                            <span style={{
                                background: p.status === 'Completed' ? '#dcfce7' : '#dbeafe',
                                color: p.status === 'Completed' ? '#15803d' : '#1d4ed8',
                                padding: '4px 12px', borderRadius: '20px', fontSize: '13px'
                            }}>
                                {p.status}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Notifications */}
                <div style={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 1px 4px #e2e8f0' }}>
                    <h3 style={{ color: '#334155', marginBottom: '15px' }}>🔔 Notifications</h3>
                    {notifications.map((n, i) => (
                        <div key={i} style={{ padding: '12px', background: '#f8fafc', borderRadius: '8px', marginBottom: '10px', fontSize: '14px', color: '#334155' }}>
                            {n}
                        </div>
                    ))}
                </div>

            </div>

            {/* Quick Links */}
            <div style={{ display: 'flex', gap: '15px', marginTop: '25px' }}>
                {['Appointments', 'Patient Records', 'Add Notes', 'Reports'].map(link => (
                    <div key={link} style={{ background: 'white', padding: '15px 25px', borderRadius: '10px', boxShadow: '0 1px 4px #e2e8f0', cursor: 'pointer', color: '#0ea5e9', fontWeight: '600' }}>
                        {link}
                    </div>
                ))}
            </div>

        </div>
    )
}