export default function PatientIntake() {
    return (
        <div style={{ padding: '30px', fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto' }}>
            <h1 style={{ color: '#0ea5e9', marginBottom: '30px' }}>Patient Intake Form</h1>

            {/* Basic Info */}
            <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '10px', marginBottom: '20px' }}>
                <h3 style={{ marginBottom: '15px', color: '#334155' }}>Basic Information</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                    <input placeholder="Full Name" style={inputStyle} />
                    <input placeholder="Date of Birth" type="date" style={inputStyle} />
                    <select style={inputStyle}>
                        <option>Gender</option>
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                    </select>
                    <input placeholder="Contact Number" style={inputStyle} />
                </div>
            </div>

            {/* Emergency Contact */}
            <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '10px', marginBottom: '20px' }}>
                <h3 style={{ marginBottom: '15px', color: '#334155' }}>Emergency Contact</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                    <input placeholder="Emergency Contact Name" style={inputStyle} />
                    <input placeholder="Emergency Contact Number" style={inputStyle} />
                </div>
            </div>

            {/* Medical Info */}
            <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '10px', marginBottom: '20px' }}>
                <h3 style={{ marginBottom: '15px', color: '#334155' }}>Medical Information</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                    <select style={inputStyle}>
                        <option>Blood Group</option>
                        <option>A+</option><option>A-</option>
                        <option>B+</option><option>B-</option>
                        <option>O+</option><option>O-</option>
                        <option>AB+</option><option>AB-</option>
                    </select>
                    <input placeholder="Allergies" style={inputStyle} />
                    <input placeholder="Chronic Conditions" style={inputStyle} />
                    <input placeholder="Current Medications" style={inputStyle} />
                </div>
            </div>

            {/* Buttons */}
            <div style={{ display: 'flex', gap: '15px' }}>
                <button style={{ background: '#0ea5e9', color: 'white', padding: '12px 30px', border: 'none', borderRadius: '8px', fontSize: '16px', cursor: 'pointer' }}>
                    Submit
                </button>
                <button style={{ background: '#64748b', color: 'white', padding: '12px 30px', border: 'none', borderRadius: '8px', fontSize: '16px', cursor: 'pointer' }}>
                    Save Draft
                </button>
            </div>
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