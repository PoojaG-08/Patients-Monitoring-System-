import React, { useState, useEffect } from 'react';

// --- Icons (Inline SVG) ---
const ActivityIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>;
const UsersIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>;
const AlertCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>;
const HeartIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="heartbeat-icon"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>;
const ThermometerIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"></path></svg>;
const DropletIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"></path></svg>;
const SearchIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--text-muted)' }}><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>;
const BellIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>;
const SettingsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>;
const LungsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"></path><path d="M12 7c-2 0-3 2-3 4s1 3 1 5-1 4-2 4-5-2-5-8 2-6 5-6 2-2 4-2"></path><path d="M12 7c2 0 3 2 3 4s-1 3-1 5 1 4 2 4 5-2 5-8-2-6-5-6-2-2-4-2"></path></svg>;
const ClipboardIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect></svg>;
const UserIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>;
const CalendarIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>;
const LogOutIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>;

// --- Mock Data ---
const INITIAL_PATIENTS = [
  { id: 1, name: "Eleanor Pena", bed: "ICU-01", age: 64, status: "critical", heartRate: 118, spo2: 88, temp: 39.2, bp: "150/95", phone: "+1 (555) 123-4567", history: "Hypertension, recent myocardial infarction." },
  { id: 2, name: "Cameron Williamson", bed: "WARD-A12", age: 45, status: "stable", heartRate: 72, spo2: 98, temp: 36.8, bp: "120/80", phone: "+1 (555) 987-6543", history: "Post-appendectomy observation." },
  { id: 3, name: "Esther Howard", bed: "WARD-B05", age: 32, status: "stable", heartRate: 68, spo2: 99, temp: 36.6, bp: "115/75", phone: "+1 (555) 456-7890", history: "Routine checkup, pregnant 24 weeks." },
  { id: 4, name: "Robert Fox", bed: "ICU-04", age: 78, status: "critical", heartRate: 45, spo2: 92, temp: 36.1, bp: "90/60", phone: "+1 (555) 222-3333", history: "Severe bradycardia." },
];

const RECENT_ALERTS = [
  { id: 1, type: "critical", patient: "Eleanor Pena", message: "SpO2 dropped below 90%", time: "2 mins ago" },
  { id: 2, type: "critical", patient: "Robert Fox", message: "Bradycardia detected (45 BPM)", time: "5 mins ago" },
  { id: 3, type: "warning", patient: "Jane Cooper", message: "Slight temperature elevation", time: "15 mins ago" },
];

// --- Authentication / Login Page ---
const LoginPage = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    // Mock Authentication Logic
    const isDoctor = email.toLowerCase().includes('dr') || email.toLowerCase().includes('doctor');

    if (isDoctor) {
      onLogin('doctor', null);
    } else {
      // Mock log in as Patient ID 1 (Eleanor)
      onLogin('patient', 1);
    }
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', width: '100vw', background: 'var(--bg-dark)' }}>
      <div className="glass-panel" style={{ padding: '3rem', maxWidth: '400px', width: '90%', textAlign: 'center', animation: 'slide-in 0.5s ease' }}>
        <div style={{ width: '60px', height: '60px', background: 'linear-gradient(135deg, var(--color-primary), var(--color-cyan))', borderRadius: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', boxShadow: '0 0 20px rgba(6, 182, 212, 0.4)' }}>
          <ActivityIcon />
        </div>
        <h1 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }} className="text-gradient">MediPulse Login</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', fontSize: '0.875rem' }}>Enter your credentials to access the portal.</p>

        {error && <div style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--color-danger)', padding: '0.75rem', borderRadius: '8px', marginBottom: '1.5rem', fontSize: '0.875rem', border: '1px solid rgba(239, 68, 68, 0.3)' }}>{error}</div>}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', textAlign: 'left' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>Email Address</label>
            <input
              type="email"
              className="form-input"
              placeholder="doctor@hospital.com or patient@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>Password</label>
            <input
              type="password"
              className="form-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem', padding: '1rem' }}>Secure Login</button>
        </form>
        <p style={{ marginTop: '1.5rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>* Tip: Include "doctor" in email for Staff Portal, anything else for Patient Portal.</p>
      </div>
    </div>
  );
};


// --- Shared Components ---

const Sidebar = ({ activePage, setActivePage, role, onLogout }) => (
  <aside className="sidebar glass-panel">
    <div className="sidebar-header">
      <div className="sidebar-logo"><ActivityIcon /></div>
      <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold' }} className="text-gradient">MediPulse</h2>
    </div>

    <nav className="sidebar-nav">
      {role === 'doctor' ? (
        <>
          <a className={`nav-item ${activePage === 'dashboard' ? 'active' : ''}`} onClick={() => setActivePage('dashboard')}>
            <ActivityIcon /><span>Dashboard</span>
          </a>
          <a className={`nav-item ${activePage === 'patients' || activePage === 'profile' ? 'active' : ''}`} onClick={() => setActivePage('patients')}>
            <UsersIcon /><span>Patients</span>
          </a>
          <a className={`nav-item ${activePage === 'alerts' ? 'active' : ''}`} onClick={() => setActivePage('alerts')}>
            <AlertCircleIcon /><span>Alerts</span>
          </a>
          <a className={`nav-item ${activePage === 'doctor-profile' ? 'active' : ''}`} onClick={() => setActivePage('doctor-profile')}>
            <UserIcon /><span>My Profile</span>
          </a>
        </>
      ) : (
        <>
          <a className={`nav-item ${activePage === 'dashboard' ? 'active' : ''}`} onClick={() => setActivePage('dashboard')}>
            <ActivityIcon /><span>My Vitals</span>
          </a>
          <a className={`nav-item ${activePage === 'medical-record' ? 'active' : ''}`} onClick={() => setActivePage('medical-record')}>
            <ClipboardIcon /><span>Medical Record</span>
          </a>
          <a className={`nav-item ${activePage === 'appointments' ? 'active' : ''}`} onClick={() => setActivePage('appointments')}>
            <CalendarIcon /><span>Appointments</span>
          </a>
        </>
      )}
      <a className={`nav-item ${activePage === 'settings' ? 'active' : ''}`} onClick={() => setActivePage('settings')}>
        <SettingsIcon /><span>Settings</span>
      </a>
      <a className="nav-item" onClick={onLogout} style={{ marginTop: 'auto', color: 'var(--color-danger)' }}>
        <LogOutIcon /><span>Logout</span>
      </a>
    </nav>
  </aside>
);

const Header = ({ title, searchQuery, setSearchQuery, role, setActivePage }) => (
  <header className="header glass-panel">
    <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{title}</div>
    {role === 'doctor' && searchQuery !== undefined && (
      <div className="search-bar" style={{ marginLeft: 'auto', marginRight: '1rem' }}>
        <SearchIcon />
        <input
          type="text"
          placeholder="Search patient, bed, or ID..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
    )}
    <div className="header-actions" style={{ marginLeft: (role !== 'doctor' || searchQuery === undefined) ? 'auto' : '0' }}>
      <button className="icon-btn" onClick={() => setActivePage(role === 'doctor' ? 'alerts' : 'appointments')}>
        <BellIcon />{role === 'doctor' && <span className="badge">3</span>}
      </button>
      <button className="icon-btn" onClick={() => setActivePage('settings')}><SettingsIcon /></button>
    </div>
  </header>
);

const StatCard = ({ title, value, icon, trend, isPositive, colorClass, bgClass }) => (
  <div className="stat-card glass-panel">
    <div className={`stat-icon ${bgClass}`} style={{ background: `var(--bg-panel)`, border: `1px solid var(--border-panel)` }}>
      <div className={colorClass}>{icon}</div>
    </div>
    <div className="stat-info">
      <h3>{title}</h3>
      <p>{value}</p>
      {trend && (
        <div className={`stat-trend ${isPositive ? 'trend-success' : 'trend-danger'}`} style={{ color: isPositive ? 'var(--color-success)' : 'var(--color-danger)' }}>
          {isPositive ? '↑' : '↓'} {trend} since last hour
        </div>
      )}
    </div>
  </div>
);

const PatientCard = ({ patient, onClick }) => {
  const isCritical = patient.status === 'critical';

  return (
    <div
      className={`patient-card glass-panel ${isCritical ? 'critical' : ''}`}
      onClick={() => onClick && onClick(patient.id)}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
    >
      <div className="patient-header">
        <div className="patient-info">
          <div className="bed-number">{patient.bed}</div>
          <div className="patient-details">
            <h3>{patient.name}</h3>
            <p>Age: {patient.age} • ID: M-{patient.id * 10482}</p>
          </div>
        </div>
        <div className={`status-badge ${isCritical ? 'status-critical' : 'status-stable'}`}>
          {patient.status}
        </div>
      </div>

      <div className="vitals-grid">
        <div className="vital-box">
          <div className="vital-header"><HeartIcon /> Heart Rate</div>
          <div className={`vital-value ${patient.heartRate > 100 || patient.heartRate < 60 ? 'color-danger' : 'color-success'}`}>
            {patient.heartRate} <span className="vital-unit">bpm</span>
          </div>
        </div>
        <div className="vital-box">
          <div className="vital-header"><LungsIcon /> SpO2</div>
          <div className={`vital-value ${patient.spo2 < 95 ? 'color-warning' : 'color-primary'}`}>
            {patient.spo2} <span className="vital-unit">%</span>
          </div>
        </div>
        <div className="vital-box">
          <div className="vital-header"><DropletIcon /> Blood Pressure</div>
          <div className={`vital-value ${patient.status === 'critical' ? 'color-danger' : 'color-text-main'}`}>
            {patient.bp} <span className="vital-unit">mmHg</span>
          </div>
        </div>
        <div className="vital-box">
          <div className="vital-header"><ThermometerIcon /> Temp</div>
          <div className={`vital-value ${patient.temp > 38 ? 'color-danger' : 'color-text-main'}`}>
            {patient.temp} <span className="vital-unit">°C</span>
          </div>
        </div>
      </div>
    </div>
  );
};


// --- Doctor Pages ---

const DoctorDashboard = ({ patients, setActivePage, onViewProfile }) => (
  <>
    <div className="stats-grid">
      <StatCard title="Total Patients" value={patients.length} icon={<UsersIcon />} trend="2" isPositive={true} colorClass="color-primary" bgClass="bg-primary-light" />
      <StatCard title="Critical Condition" value={patients.filter(p => p.status === 'critical').length} icon={<AlertCircleIcon />} trend="1" isPositive={false} colorClass="color-danger" bgClass="bg-danger-light" />
      <StatCard title="Available Beds" value="12" icon={<ActivityIcon />} trend="3" isPositive={true} colorClass="color-success" bgClass="bg-success-light" />
    </div>

    <div style={{ display: 'flex', gap: '1.5rem', flex: 1 }}>
      <div style={{ flex: 3 }}>
        <div className="section-title">
          Live Patient Monitoring
          <button onClick={() => setActivePage('patients')} className="btn btn-outline" style={{ padding: '0.4rem 1rem', fontSize: '0.875rem' }}>View All</button>
        </div>
        <div className="patients-grid">
          {patients.slice(0, 4).map(patient => (
            <PatientCard key={patient.id} patient={patient} onClick={onViewProfile} />
          ))}
        </div>
      </div>

      <div style={{ flex: 1 }} className="alerts-panel">
        <div className="section-title">
          Recent Alerts
          <button onClick={() => setActivePage('alerts')} style={{ background: 'transparent', border: 'none', color: 'var(--color-primary)', cursor: 'pointer', fontSize: '0.875rem' }}>See all</button>
        </div>
        {RECENT_ALERTS.slice(0, 3).map(alert => (
          <div key={alert.id} className="alert-item" style={{ borderLeftColor: alert.type === 'critical' ? 'var(--color-danger)' : 'var(--color-warning)' }}>
            <div className="alert-icon" style={{ color: alert.type === 'critical' ? 'var(--color-danger)' : 'var(--color-warning)' }}>
              {alert.type === 'critical' ? <AlertCircleIcon /> : <ActivityIcon />}
            </div>
            <div className="alert-content">
              <h4>{alert.patient}</h4>
              <p>{alert.message}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </>
);

const PatientsList = ({ patients, onViewProfile }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', animation: 'slide-in 0.5s ease' }}>
    <div className="patients-grid">
      {patients.map(patient => (
        <PatientCard key={patient.id} patient={patient} onClick={onViewProfile} />
      ))}
    </div>
  </div>
);

const AlertsList = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', animation: 'slide-in 0.5s ease' }}>
    <div className="alerts-panel glass-panel" style={{ padding: '2rem' }}>
      {RECENT_ALERTS.map(alert => (
        <div key={alert.id} className="alert-item" style={{ background: 'rgba(0,0,0,0.2)', marginBottom: '1rem', borderLeftColor: alert.type === 'critical' ? 'var(--color-danger)' : 'var(--color-warning)' }}>
          <div className="alert-icon" style={{ color: alert.type === 'critical' ? 'var(--color-danger)' : 'var(--color-warning)' }}>
            {alert.type === 'critical' ? <AlertCircleIcon /> : <ActivityIcon />}
          </div>
          <div className="alert-content">
            <h4>{alert.patient} - <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>{alert.time}</span></h4>
            <p>{alert.message}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const DoctorProfile = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '800px', animation: 'slide-in 0.5s ease' }}>
    <div className="glass-panel" style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '2rem' }}>
        <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--color-primary), var(--color-cyan))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', fontWeight: 'bold' }}>
          SJ
        </div>
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>Dr. Sarah Jenkins</h1>
          <p style={{ color: 'var(--color-primary)', fontWeight: '500' }}>Lead Cardiologist</p>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: '0.5rem' }}>ID: DOC-9942 • Dept: Cardiology / ICU</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        <div className="vital-box" style={{ background: 'rgba(0,0,0,0.2)' }}>
          <h4 style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Current Shift</h4>
          <p style={{ fontSize: '1.125rem' }}>08:00 AM - 08:00 PM</p>
        </div>
        <div className="vital-box" style={{ background: 'rgba(0,0,0,0.2)' }}>
          <h4 style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Assigned Patients</h4>
          <p style={{ fontSize: '1.125rem', color: 'var(--color-primary)' }}>12 Active</p>
        </div>
      </div>
    </div>
  </div>
);

// --- Patient Personal Pages ---

const PatientDashboard = ({ patient }) => {
  if (!patient) return null;
  const isCritical = patient.status === 'critical';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', animation: 'slide-in 0.5s ease' }}>
      <div className="glass-panel" style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--color-purple), var(--color-cyan))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: 'bold' }}>
            {patient.name.charAt(0)}
          </div>
          <div>
            <h1 style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>Welcome back, {patient.name.split(' ')[0]}</h1>
            <p style={{ color: 'var(--text-muted)' }}>Your vitals are actively being monitored by Dr. Jenkins.</p>
          </div>
        </div>
      </div>

      <div className="section-title">My Real-Time Vitals</div>
      <div className="vitals-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        <div className="vital-box glass-panel" style={{ padding: '1.5rem' }}>
          <div className="vital-header"><HeartIcon /> Heart Rate</div>
          <div className={`vital-value ${patient.heartRate > 100 || patient.heartRate < 60 ? 'color-danger' : 'color-success'}`} style={{ fontSize: '2rem' }}>{patient.heartRate} <span className="vital-unit">bpm</span></div>
        </div>
        <div className="vital-box glass-panel" style={{ padding: '1.5rem' }}>
          <div className="vital-header"><LungsIcon /> SpO2</div>
          <div className={`vital-value ${patient.spo2 < 95 ? 'color-warning' : 'color-primary'}`} style={{ fontSize: '2rem' }}>{patient.spo2} <span className="vital-unit">%</span></div>
        </div>
        <div className="vital-box glass-panel" style={{ padding: '1.5rem' }}>
          <div className="vital-header"><DropletIcon /> BP</div>
          <div className={`vital-value ${patient.status === 'critical' ? 'color-danger' : 'color-text-main'}`} style={{ fontSize: '2rem' }}>{patient.bp} <span className="vital-unit">mmHg</span></div>
        </div>
        <div className="vital-box glass-panel" style={{ padding: '1.5rem' }}>
          <div className="vital-header"><ThermometerIcon /> Temp</div>
          <div className={`vital-value ${patient.temp > 38 ? 'color-danger' : 'color-text-main'}`} style={{ fontSize: '2rem' }}>{patient.temp} <span className="vital-unit">°C</span></div>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '2rem', height: '250px', display: 'flex', flexDirection: 'column' }}>
        <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><ActivityIcon /> Live ECG Monitor</h3>
        <div style={{ flex: 1, background: 'rgba(0,0,0,0.3)', borderRadius: '12px', padding: '1rem', position: 'relative', overflow: 'hidden' }}>
          <svg viewBox="0 0 500 100" style={{ width: '100%', height: '100%' }}>
            <polyline className="ecg-line" points="0,50 50,50 60,30 70,70 80,50 200,50 210,30 220,90 230,10 240,50 400,50 410,20 420,80 430,50 500,50" style={{ stroke: isCritical ? 'var(--color-danger)' : 'var(--color-success)', strokeWidth: 3 }} />
          </svg>
        </div>
      </div>
    </div>
  );
};

const PatientMedicalRecord = ({ patient }) => {
  if (!patient) return null;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '800px', animation: 'slide-in 0.5s ease' }}>
      <div className="glass-panel" style={{ padding: '2rem' }}>
        <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border-panel)', paddingBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><ClipboardIcon /> Personal Medical Record</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
          <div><p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Full Name</p><p style={{ fontSize: '1.125rem' }}>{patient.name}</p></div>
          <div><p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Age</p><p style={{ fontSize: '1.125rem' }}>{patient.age}</p></div>
          <div><p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Contact Phone</p><p style={{ fontSize: '1.125rem' }}>{patient.phone || 'N/A'}</p></div>
          <div><p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Current Bed Assignment</p><p style={{ fontSize: '1.125rem' }}>{patient.bed}</p></div>
        </div>
        <h4 style={{ color: 'var(--color-primary)', marginBottom: '0.5rem' }}>Medical History & Notes</h4>
        <p style={{ color: 'var(--text-muted)', lineHeight: '1.6', background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px' }}>{patient.history || "No significant prior medical history recorded."}</p>
        <h4 style={{ color: 'var(--color-warning)', marginTop: '2rem', marginBottom: '0.5rem' }}>Current Interventions</h4>
        <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-muted)', lineHeight: '1.8' }}>
          <li>Continuous vitals monitoring system connected</li>
          <li>Prescribed rest and hydration</li>
          {patient.status === 'critical' && <li style={{ color: 'var(--color-danger)' }}>High priority observation by nursing staff</li>}
        </ul>
      </div>
    </div>
  )
};

const PatientAppointments = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '800px', animation: 'slide-in 0.5s ease' }}>
    <div className="glass-panel" style={{ padding: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div>
        <h3 style={{ marginBottom: '0.5rem' }}>Next Appointment</h3>
        <p style={{ color: 'var(--text-muted)' }}>Follow-up with Dr. Sarah Jenkins</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1rem', color: 'var(--color-primary)' }}>
          <CalendarIcon /> <span>October 24th, 10:00 AM</span>
        </div>
      </div>
      <button className="btn btn-outline">Reschedule</button>
    </div>

    <div className="glass-panel" style={{ padding: '2rem' }}>
      <h3 style={{ marginBottom: '1.5rem' }}>Request New Appointment</h3>
      <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }} onSubmit={e => { e.preventDefault(); alert('Request sent!'); }}>
        <div className="form-group">
          <label>Reason for Visit</label>
          <input type="text" className="form-input" placeholder="e.g. Routine checkup, experiencing pain..." required />
        </div>
        <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>Submit Request</button>
      </form>
    </div>
  </div>
);

// --- Common Sub-pages ---
const SettingsPage = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '800px', animation: 'slide-in 0.5s ease' }}>
    <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div>
        <h3 style={{ marginBottom: '1rem', borderBottom: '1px solid var(--border-panel)', paddingBottom: '0.5rem' }}>Appearance</h3>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <div style={{ padding: '1rem', border: '2px solid var(--color-primary)', borderRadius: '8px', cursor: 'pointer', textAlign: 'center', flex: 1, background: 'rgba(59, 130, 246, 0.1)' }}>Dark Mode (Active)</div>
          <div style={{ padding: '1rem', border: '1px solid var(--border-panel)', borderRadius: '8px', cursor: 'pointer', textAlign: 'center', flex: 1, opacity: 0.5 }}>Light Mode (Unavailable)</div>
        </div>
      </div>
      <div>
        <h3 style={{ marginBottom: '1rem', borderBottom: '1px solid var(--border-panel)', paddingBottom: '0.5rem' }}>Account Security</h3>
        <button className="btn btn-outline" style={{ width: '100%', maxWidth: '200px' }}>Change Password</button>
      </div>
    </div>
  </div>
);

// --- Main App ---

function App() {
  const [auth, setAuth] = useState(null); // { role: 'doctor' | 'patient', id?: number }
  const [activePage, setActivePage] = useState('dashboard');
  const [activePatientId, setActivePatientId] = useState(null);
  const [patients, setPatients] = useState(INITIAL_PATIENTS);
  const [searchQuery, setSearchQuery] = useState('');

  // Handle Login
  const handleLogin = (role, id = null) => {
    setAuth({ role, id });
    setActivePage('dashboard');
  };

  // Live data simulation
  useEffect(() => {
    if (!auth) return;
    const interval = setInterval(() => {
      setPatients(prev => prev.map(p => {
        const jitter = p.status === 'critical' ? (Math.random() * 4 - 2) : (Math.random() * 2 - 1);
        return { ...p, heartRate: Math.max(40, Math.min(180, Math.round(p.heartRate + jitter))) };
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, [auth]);

  if (!auth) {
    return <LoginPage onLogin={handleLogin} />;
  }

  const isDoctor = auth.role === 'doctor';

  const searchedPatients = patients.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.bed.toLowerCase().includes(searchQuery.toLowerCase()) ||
    String(p.id).includes(searchQuery)
  );

  const getPageTitle = () => {
    switch (activePage) {
      case 'dashboard': return isDoctor ? 'Doctor Dashboard' : 'My Personal Vitals';
      case 'patients': return 'Patient Roster';
      case 'profile': return isDoctor ? 'Patient Overview' : 'My Medical Record';
      case 'doctor-profile': return 'Doctor Profile';
      case 'alerts': return 'System Alerts';
      case 'settings': return 'Settings';
      case 'medical-record': return 'Medical Record';
      case 'appointments': return 'My Appointments';
      default: return 'MediPulse Hub';
    }
  };

  const renderContent = () => {
    if (isDoctor) {
      switch (activePage) {
        case 'dashboard': return <DoctorDashboard patients={searchedPatients} setActivePage={setActivePage} onViewProfile={(id) => { setActivePatientId(id); setActivePage('profile'); }} />;
        case 'patients': return <PatientsList patients={searchedPatients} onViewProfile={(id) => { setActivePatientId(id); setActivePage('profile'); }} />;
        case 'alerts': return <AlertsList />;
        case 'doctor-profile': return <DoctorProfile />;
        case 'settings': return <SettingsPage />;
        case 'profile':
          const pat = patients.find(p => p.id === activePatientId);
          return pat ? (
            <div style={{ animation: 'slide-in 0.5s ease' }}>
              <button className="btn btn-outline" onClick={() => setActivePage('patients')} style={{ marginBottom: '1rem' }}>← Back to Roster</button>
              <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                <PatientCard patient={pat} />
                <div className="glass-panel" style={{ flex: 1, padding: '1.5rem' }}>
                  <h3 style={{ marginBottom: '1rem', color: 'var(--color-primary)' }}>Medical History</h3>
                  <p style={{ color: 'var(--text-muted)' }}>{pat.history}</p>
                </div>
              </div>
            </div>
          ) : null;
        default: return <DoctorDashboard patients={searchedPatients} setActivePage={setActivePage} onViewProfile={(id) => { setActivePatientId(id); setActivePage('profile'); }} />;
      }
    } else {
      // Patient View
      const myData = patients.find(p => p.id === auth.id);
      switch (activePage) {
        case 'dashboard': return <PatientDashboard patient={myData} />;
        case 'medical-record': return <PatientMedicalRecord patient={myData} />;
        case 'appointments': return <PatientAppointments />;
        case 'settings': return <SettingsPage />;
        default: return <PatientDashboard patient={myData} />;
      }
    }
  };

  return (
    <div className="app-container">
      <Sidebar activePage={activePage} setActivePage={setActivePage} role={auth.role} onLogout={() => setAuth(null)} />
      <main className="main-content">
        <Header
          title={getPageTitle()}
          searchQuery={isDoctor && ['dashboard', 'patients'].includes(activePage) ? searchQuery : undefined}
          setSearchQuery={setSearchQuery}
          role={auth.role}
          setActivePage={setActivePage}
        />
        {renderContent()}
      </main>
    </div>
  );
}

export default App;
