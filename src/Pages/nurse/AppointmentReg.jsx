const patients = ["Ravi Kumar", "Meena Shah", "Arjun Reddy", "Priya Singh"]
const doctors = ["Dr. Anand", "Dr. Priya", "Dr. Ramesh", "Dr. Kavitha"]

export default function AppointmentReg() {
    return (
        <div style={{ padding: '30px', fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto' }}>
            <h1 style={{ color: '#0ea5e9', marginBottom: '30px' }}>Appointment Registration</h1>

            {/* Patient Select */}
            <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '10px', marginBottom: '20px' }}>
                <h3 style={{ marginBottom: '15px', color: '#334155' }}>Patient</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                    <select style={inputStyle}>
                        <option>Select Existing Patient</option>
                        {patients.map(p => <option key={p}>{p}</option>)}
                    </select>
                    <input placeholder="Or search patient name" style={inputStyle} />
                </div>
            </div>

            {/* Doctor Select */}
            <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '10px', marginBottom: '20px' }}>
                <h3 style={{ marginBottom: '15px', color: '#334155' }}>Doctor</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                    <select style={inputStyle}>
                        <option>Select Doctor</option>
                        {doctors.map(d => <option key={d}>{d}</option>)}
                    </select>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ width: '12px', height: '12px', background: '#22c55e', borderRadius: '50%', display: 'inline-block' }}></span>
                        <span style={{ color: '#22c55e', fontSize: '14px' }}>Available Today</span>
                    </div>
                </div>
            </div>

            {/* Date Time & Type */}
            <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '10px', marginBottom: '20px' }}>
                <h3 style={{ marginBottom: '15px', color: '#334155' }}>Appointment Details</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                    <input type="date" style={inputStyle} />
                    <input type="time" style={inputStyle} />
                    <select style={inputStyle}>
                        <option>Appointment Type</option>
                        <option>General Checkup</option>
                        <option>Follow Up</option>
                        <option>Emergency</option>
                        <option>Consultation</option>
                    </select>
                    <input placeholder="Notes (optional)" style={inputStyle} />
                </div>
            </div>

            {/* Button */}
            <button style={{ background: '#0ea5e9', color: 'white', padding: '12px 30px', border: 'none', borderRadius: '8px', fontSize: '16px', cursor: 'pointer' }}>
                Confirm Booking ✓
            </button>
        </div>
    )
}

const inputStyle = {
    padding: '10px',
    border: '1px solid #cbd5e1',
    borderRadius: '6px',
    fontSize: '14px',
    width: '100%'
}