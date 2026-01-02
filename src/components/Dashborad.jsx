import React from 'react';
import { Link } from "react-router-dom";
import './Dashboard.css';
import { 
  LayoutDashboard, FileText, BookOpen, UserPlus, 
  BarChart3, Search, Bell, LogOut, TrendingUp , MessageCircle
} from 'lucide-react';
import image19 from '../assets/image19.png';
import image18 from '../assets/image18.png';
import logo from '../assets/OFPPT.png';

const Dashboard = () => {
  const stats = [
    { label: 'Modulés Programmés', value: 40, trend: '94%' },
    { label: 'Dossiers Déposés', value: 25, trend: '40%' },
    { label: 'Conformés', value: 29, trend: '51%' },
  ];

  const data = [
    { filiere: 'Development Digital', module: 'M01', group: 'Dev101', resp: 'Hamza Ibourk', status: 'En Cours' },
    { filiere: 'Graphic Design', module: 'M02', group: 'Gr1', resp: 'Hamza Hamouch', status: 'Déposé' },
    { filiere: 'Batément', module: 'M03', group: 'AB1', resp: 'Yassine Abid', status: 'Conformé' },
    { filiere: 'Réseaux et Systèmes', module: 'M04', group: 'Ré2', resp: 'Adam Naciri', status: 'En Cours' },
    { filiere: 'Génie Électrique', module: 'M05', group: 'GI6', resp: 'MR.X', status: 'Déposé' },
    { filiere: 'Systèmes d’Information', module: 'M06', group: 'SD7', resp: 'MR.X', status: 'Conformé' },
  ];

  // ===== Functions for action buttons =====
  const handleAffecterModules = () => {
    alert("Vous allez affecter les modules aux formateurs !");
  };

  const handleAffecterVerificateur = () => {
    alert("Vous allez affecter un vérificateur !");
  };

  const handleExporterEtat = () => {
    alert("Exportation de l'état en cours...");
  };

  return (
    <div className="dashboard-wrapper">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo-section">
          <div className="logo-circle"><img src={logo} alt="" /></div>
          <span className="logo-text">CENTRE MIXTE</span>
        </div>
        <nav className="nav-menu">
          <Link to="/" className="nav-item active">
            <LayoutDashboard color="#ECF39E" size={20}/> Dashboard
          </Link>
          <Link to="/tableaude" className="nav-item">
            <FileText color="#ECF39E" size={20}/> Tableau de
          </Link>
          <Link to="/modules" className="nav-item">
            <BookOpen color="#ECF39E" size={20}/> Modules
          </Link>
          <Link to="/affectations" className="nav-item">
            <UserPlus color="#ECF39E" size={20}/> Affectations
          </Link>
          <Link to="/statistique" className="nav-item">
            <BarChart3 color="#ECF39E" size={20}/> Statistique
          </Link>
        </nav>
        <div className="sidebar-images">
          <img src={image19} alt="" />
          <img src={image18} alt="" />
        </div>
        <div className="logout-btn">
          <LogOut color="#ECF39E" size={20}/> Logout
        </div>
      </aside>

      {/* Main */}
      <main className="main-content">
        <header className="top-header">
          <div className="search-bar">
            <Search size={18} className="search-icon" />
            <input type="text" placeholder="Search..." />
          </div>
          <div className="user-profile">
            <div className="notification-icon">
              <Bell color="#ECF39E" size={20} />
              <span className="notification-badge">0</span>
            </div>
            <div className="notification-icon">
              <MessageCircle color="#ECF39E" size={20} />
              <span className="notification-badge">0</span>
            </div>
            <img src="https://i.pravatar.cc/150?u=12" alt="admin" className="avatar" />
            <div className="profile-info">
              <span className="user-role">Directeur</span><br />
              <span className="user-org">OFPPT</span>
            </div>
          </div>
        </header>

        <section className="dashboard-body">
          {/* Stats */}
          <div className='stats-overview'>
            <h2 className="title-small">centre mixte de formation professionnelle agadir</h2>
            <h1 className="main-number">104</h1>
            <div className="stats-container">
              {stats.map((s, i) => (
                <div key={i} className="stat-card">
                  <span className="stat-label">{s.label}</span>
                  <div className="stat-footer">
                    <span className="stat-value">{s.value}</span>
                    <div className="trend-badge">{s.trend} <TrendingUp size={14} /></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Table */}
          <div className="table-section">
            <div className="table-header">
              <div>
                <h3>Affectations résentes</h3>
                <span className="active-members">Active Members</span>
              </div>
              <div className="filter-text">Short by : <b>Filtre </b></div>
            </div>

            <table className="custom-table">
              <thead>
                <tr>
                  <th>Filères</th>
                  <th>Module</th>
                  <th>Group</th>
                  <th>Responsable</th>
                  <th>Statut</th>
                </tr>
              </thead>
              <tbody>
                {data.map((row, idx) => (
                  <tr key={idx}>
                    <td>{row.filiere}</td>
                    <td>{row.module}</td>
                    <td>{row.group}</td>
                    <td>{row.resp}</td>
                    <td>
                      <span className={`status-pill ${row.status.toLowerCase().replace(" ", "-")}`}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Action buttons */}
            <div className="action-buttons">
              <button className="btn btn-filled" onClick={handleAffecterModules}>Affecter Modules aux formateurs</button>
              <button className="btn btn-outline" onClick={handleAffecterVerificateur}>Affecter Vérificateur</button>
              <button className="btn btn-outline export-btn" onClick={handleExporterEtat}>Exporter état</button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
