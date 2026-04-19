const appointments = [
    { id: 1, patient: "Ravi Kumar", date: "2026-04-19", time: "10:00 AM", type: "General Checkup", status: "Completed" },
    { id: 2, patient: "Meena Shah", date: "2026-04-19", time: "11:30 AM", type: "Follow Up", status: "Upcoming" },
    { id: 3, patient: "Arjun Reddy", date: "2026-04-20", time: "09:00 AM", type: "Emergency", status: "Upcoming" },
    { id: 4, patient: "Priya Singh", date: "2026-04-20", time: "02:00 PM", type: "Consultation", status: "Completed" },
    { id: 5, patient: "Suresh Babu", date: "2026-04-21", time: "03:30 PM", type: "General Checkup", status: "Upcoming" },
]

const statusColor = {
    Upcoming: { background: '#dbeafe', color: '#1d4ed8' },
    Completed: { background: '#dcfce7', color: '#15803d' },
    Cancelled: { background: '#fee2e2', color: '#dc2626' },
}

export default function Appointments() {
    return (
        <div style={{ padding: '30px', fontFamily: 'sans-serif', background: '#f1f5f9', minHeight: '100vh' }}>
            <h1 style={{ color: '#0ea5e9', marginBottom: '30px' }}>My Appointments</h1>

            {/* Filters */}
            <div style={{ display: 'flex', gap: '15px', marginBottom: '25px', flexWrap: 'wrap' }}>
                <input placeholder="Search patient name..." style={inputStyle} />
                <select style={inputStyle}>
                    <option>Filter by Status</option>
                    <option>Upcoming</option>
                    <option>Completed</option>
                    <option>Cancelled</option>
                </select>
                <input type="date" style={inputStyle} />
            </div>

            {/* Appointment Cards */}
            <div style={{ display: 'grid', gap: '15px' }}>
                {appointments.map(a => (
                    <div key={a.id} style={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 1px 4px #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>

                        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                            {/* Avatar */}
                            <div style={{ width: '48px', height: '48px', background: '#e0f2fe', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0ea5e9', fontWeight: 'bold', fontSize: '18px' }}>
                                {a.patient[0]}
                            </div>
                            <div>
                                <p style={{ margin: 0, fontWeight: '700', color: '#1e293b', fontSize: '16px' }}>{a.patient}</p>
                                <p style={{ margin: '4px 0 0', color: '#64748b', fontSize: '14px' }}>{a.date} · {a.time}</p>
                                <p style={{ margin: '2px 0 0', color: '#94a3b8', fontSize: '13px' }}>{a.type}</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                            <span style={{ ...statusColor[a.status], padding: '5px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: 'bold' }}>
                                {a.status}
                            </span>
                            <button style={{ background: '#0ea5e9', color: 'white', border: 'none', padding: '8px 18px', borderRadius: '8px', cursor: 'pointer', fontSize: '14px' }}>
                                View Details
                            </button>
                        </div>

                    </div>
                ))}
            </div>
        </div>
    )
}

const inputStyle = {
    padding: '10px',
    border: '1px solid #cbd5e1',
    borderRadius: '6px',
    fontSize: '14px',
}