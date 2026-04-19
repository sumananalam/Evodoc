const appointments = [
    { id: 1, patient: "Ravi Kumar", doctor: "Dr. Anand", date: "2026-04-19", time: "10:00 AM", type: "General Checkup", status: "Scheduled" },
    { id: 2, patient: "Meena Shah", doctor: "Dr. Priya", date: "2026-04-19", time: "11:30 AM", type: "Follow Up", status: "Completed" },
    { id: 3, patient: "Arjun Reddy", doctor: "Dr. Ramesh", date: "2026-04-20", time: "09:00 AM", type: "Emergency", status: "Cancelled" },
    { id: 4, patient: "Priya Singh", doctor: "Dr. Kavitha", date: "2026-04-20", time: "02:00 PM", type: "Consultation", status: "Scheduled" },
    { id: 5, patient: "Suresh Babu", doctor: "Dr. Anand", date: "2026-04-21", time: "03:30 PM", type: "General Checkup", status: "Scheduled" },
]

const statusColor = {
    Scheduled: { background: '#dbeafe', color: '#1d4ed8' },
    Completed: { background: '#dcfce7', color: '#15803d' },
    Cancelled: { background: '#fee2e2', color: '#dc2626' },
}

export default function AppointmentsList() {
    return (
        <div style={{ padding: '30px', fontFamily: 'sans-serif' }}>
            <h1 style={{ color: '#0ea5e9', marginBottom: '30px' }}>Appointments List</h1>

            {/* Filters */}
            <div style={{ display: 'flex', gap: '15px', marginBottom: '25px', flexWrap: 'wrap' }}>
                <input placeholder="Search patient name..." style={inputStyle} />
                <select style={inputStyle}>
                    <option>Filter by Doctor</option>
                    <option>Dr. Anand</option>
                    <option>Dr. Priya</option>
                    <option>Dr. Ramesh</option>
                    <option>Dr. Kavitha</option>
                </select>
                <select style={inputStyle}>
                    <option>Filter by Status</option>
                    <option>Scheduled</option>
                    <option>Completed</option>
                    <option>Cancelled</option>
                </select>
                <input type="date" style={inputStyle} />
            </div>

            {/* Table */}
            <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', background: 'white', borderRadius: '10px', overflow: 'hidden', boxShadow: '0 1px 4px #e2e8f0' }}>
                    <thead>
                        <tr style={{ background: '#0ea5e9', color: 'white' }}>
                            <th style={thStyle}>Patient</th>
                            <th style={thStyle}>Doctor</th>
                            <th style={thStyle}>Date</th>
                            <th style={thStyle}>Time</th>
                            <th style={thStyle}>Type</th>
                            <th style={thStyle}>Status</th>
                            <th style={thStyle}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {appointments.map((a, i) => (
                            <tr key={a.id} style={{ background: i % 2 === 0 ? '#f8fafc' : 'white' }}>
                                <td style={tdStyle}>{a.patient}</td>
                                <td style={tdStyle}>{a.doctor}</td>
                                <td style={tdStyle}>{a.date}</td>
                                <td style={tdStyle}>{a.time}</td>
                                <td style={tdStyle}>{a.type}</td>
                                <td style={tdStyle}>
                                    <span style={{ ...statusColor[a.status], padding: '4px 10px', borderRadius: '20px', fontSize: '13px', fontWeight: 'bold' }}>
                                        {a.status}
                                    </span>
                                </td>
                                <td style={tdStyle}>
                                    <button style={actionBtn('#0ea5e9')}>View</button>
                                    <button style={actionBtn('#f59e0b')}>Edit</button>
                                    <button style={actionBtn('#ef4444')}>Cancel</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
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

const thStyle = {
    padding: '14px 16px',
    textAlign: 'left',
    fontWeight: '600',
}

const tdStyle = {
    padding: '12px 16px',
    borderBottom: '1px solid #e2e8f0',
    fontSize: '14px',
}

const actionBtn = (color) => ({
    background: color,
    color: 'white',
    border: 'none',
    padding: '5px 10px',
    borderRadius: '5px',
    cursor: 'pointer',
    marginRight: '5px',
    fontSize: '12px',
})