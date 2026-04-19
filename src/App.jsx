import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import PatientIntake from './Pages/nurse/PatientIntake'
import AppointmentReg from './Pages/nurse/AppointmentReg'
import AppointmentsList from './Pages/nurse/AppointmentsList'
import Dashboard from './Pages/doctor/Dashboard'
import Appointments from './Pages/doctor/Appointments'
import PatientDetails from './Pages/doctor/PatientDetails'

function Home() {
  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #e0f2fe, #f0fdf4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif' }}>
      <div style={{ textAlign: 'center' }}>
        <h1 style={{ color: '#0ea5e9', fontSize: '48px', margin: '0 0 10px' }}>EvoDoc</h1>
        <p style={{ color: '#64748b', fontSize: '18px', marginBottom: '50px' }}>Healthcare Management System</p>

        <div style={{ display: 'flex', gap: '30px', justifyContent: 'center', flexWrap: 'wrap' }}>

          {/* Nurse Portal */}
          <div style={{ background: 'white', padding: '30px', borderRadius: '16px', boxShadow: '0 4px 20px #e2e8f0', width: '260px' }}>
            <div style={{ fontSize: '40px', marginBottom: '15px' }}>🏥</div>
            <h2 style={{ color: '#0ea5e9', marginBottom: '20px' }}>Nurse / Receptionist</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <Link to="/intake" style={linkBtn('#0ea5e9')}>Patient Intake Form</Link>
              <Link to="/appointment-reg" style={linkBtn('#0ea5e9')}>Appointment Registration</Link>
              <Link to="/appointments-list" style={linkBtn('#0ea5e9')}>Appointments List</Link>
            </div>
          </div>

          {/* Doctor Portal */}
          <div style={{ background: 'white', padding: '30px', borderRadius: '16px', boxShadow: '0 4px 20px #e2e8f0', width: '260px' }}>
            <div style={{ fontSize: '40px', marginBottom: '15px' }}>👨‍⚕️</div>
            <h2 style={{ color: '#6366f1', marginBottom: '20px' }}>Doctor Portal</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <Link to="/dashboard" style={linkBtn('#6366f1')}>Dashboard</Link>
              <Link to="/doctor-appointments" style={linkBtn('#6366f1')}>Appointments</Link>
              <Link to="/patient-details" style={linkBtn('#6366f1')}>Patient Details</Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

const linkBtn = (color) => ({
  background: color,
  color: 'white',
  padding: '10px 15px',
  borderRadius: '8px',
  textDecoration: 'none',
  fontSize: '14px',
  fontWeight: '500',
  display: 'block',
  textAlign: 'center'
})

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/intake" element={<PatientIntake />} />
        <Route path="/appointment-reg" element={<AppointmentReg />} />
        <Route path="/appointments-list" element={<AppointmentsList />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/doctor-appointments" element={<Appointments />} />
        <Route path="/patient-details" element={<PatientDetails />} />
      </Routes>
    </BrowserRouter>
  )
}