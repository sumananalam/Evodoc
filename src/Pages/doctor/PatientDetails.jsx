const patient = {
    name: "Ravi Kumar",
    age: 34,
    gender: "Male",
    contact: "+91 98765 43210",
    bloodGroup: "O+",
    allergies: "Penicillin",
    conditions: "Hypertension, Diabetes",
    medications: ["Metformin 500mg", "Amlodipine 5mg"],
    visits: [
        { date: "2026-04-10", doctor: "Dr. Anand", notes: "BP slightly elevated. Continue medications." },
        { date: "2026-03-15", doctor: "Dr. Priya", notes: "Routine checkup. All vitals normal." },
        { date: "2026-02-20", doctor: "Dr. Anand", notes: "Started Metformin for diabetes management." },
    ]
}

export default function PatientDetails() {
    return (
        <div style={{ padding: '30px', fontFamily: 'sans-serif', background: '#f1f5f9', minHeight: '100vh' }}>

            {/* Header */}
            <div style={{ background: 'white', padding: '25px', borderRadius: '12px', boxShadow: '0 1px 4px #e2e8f0', marginBottom: '25px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                    <div style={{ width: '64px', height: '64px', background: '#e0f2fe', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0ea5e9', fontWeight: 'bold', fontSize: '26px' }}>
                        {patient.name[0]}
                    </div>
                    <div>
                        <h2 style={{ margin: 0, color: '#1e293b' }}>{patient.name}</h2>
                        <p style={{ margin: '4px 0 0', color: '#64748b' }}>{patient.age} years · {patient.gender} · {patient.contact}</p>
                    </div>
                </div>
                <button style={{ background: '#0ea5e9', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontSize: '14px' }}>
                    Update Record
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '25px' }}>

                {/* Medical Info */}
                <div style={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 1px 4px #e2e8f0' }}>
                    <h3 style={{ color: '#334155', marginBottom: '15px', borderBottom: '2px solid #e2e8f0', paddingBottom: '10px' }}>Medical Information</h3>
                    <div style={{ display: 'grid', gap: '12px' }}>
                        <div style={infoRow}>
                            <span style={label}>Blood Group</span>
                            <span style={value}>{patient.bloodGroup}</span>
                        </div>
                        <div style={infoRow}>
                            <span style={label}>Allergies</span>
                            <span style={{ ...value, color: '#ef4444' }}>{patient.allergies}</span>
                        </div>
                        <div style={infoRow}>
                            <span style={label}>Conditions</span>
                            <span style={value}>{patient.conditions}</span>
                        </div>
                    </div>
                </div>

                {/* Current Medications */}
                <div style={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 1px 4px #e2e8f0' }}>
                    <h3 style={{ color: '#334155', marginBottom: '15px', borderBottom: '2px solid #e2e8f0', paddingBottom: '10px' }}>Current Medications</h3>
                    {patient.medications.map((med, i) => (
                        <div key={i} style={{ padding: '10px', background: '#f0fdf4', borderRadius: '8px', marginBottom: '10px', color: '#15803d', fontSize: '14px', fontWeight: '500' }}>
                            💊 {med}
                        </div>
                    ))}
                </div>

            </div>

            {/* Visit History */}
            <div style={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 1px 4px #e2e8f0', marginBottom: '25px' }}>
                <h3 style={{ color: '#334155', marginBottom: '15px', borderBottom: '2px solid #e2e8f0', paddingBottom: '10px' }}>Past Visit Notes</h3>
                {patient.visits.map((v, i) => (
                    <div key={i} style={{ padding: '15px', background: '#f8fafc', borderRadius: '8px', marginBottom: '12px', borderLeft: '4px solid #0ea5e9' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                            <span style={{ fontWeight: '600', color: '#1e293b' }}>{v.doctor}</span>
                            <span style={{ color: '#94a3b8', fontSize: '13px' }}>{v.date}</span>
                        </div>
                        <p style={{ margin: 0, color: '#64748b', fontSize: '14px' }}>{v.notes}</p>
                    </div>
                ))}
            </div>

            {/* Add New Note */}
            <div style={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 1px 4px #e2e8f0' }}>
                <h3 style={{ color: '#334155', marginBottom: '15px', borderBottom: '2px solid #e2e8f0', paddingBottom: '10px' }}>Add New Clinical Note</h3>
                <textarea
                    placeholder="Write clinical notes here..."
                    style={{ width: '100%', height: '100px', padding: '12px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '14px', resize: 'vertical', boxSizing: 'border-box' }}
                />
                <button style={{ marginTop: '12px', background: '#0ea5e9', color: 'white', border: 'none', padding: '10px 25px', borderRadius: '8px', cursor: 'pointer', fontSize: '14px' }}>
                    Save Note
                </button>
            </div>

        </div>
    )
}

const infoRow = { display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f1f5f9' }
const label = { color: '#64748b', fontSize: '14px' }
const value = { color: '#1e293b', fontSize: '14px', fontWeight: '600' }