import React, { useState } from 'react';
import { Link } from "react-router-dom";
import './Tableaude.css';
import { 
  LayoutDashboard, FileText, BookOpen, UserPlus, 
  BarChart3, Search, Bell, LogOut, TrendingUp, MessageCircle
} from 'lucide-react';

import image19 from '../assets/image19.png';
import image18 from '../assets/image18.png';
import logo from '../assets/OFPPT.png';

const Tableaude = () => {
  const [showForm, setShowForm] = useState(false);
  const [newFiliere, setNewFiliere] = useState({
    nom: '',
    modules: '',
    code: '',
    responsable: '',
    status: true
  });

  const [filieres, setFilieres] = useState([
    { nom: 'Development Digital', modules: 'M01', code: 'Dev101', responsable: 'Hamza Ibourk', status: 'Active' },
    { nom: 'Graphic Design', modules: 'M02', code: 'Gr1', responsable: 'Hamza Hamouch', status: 'Inactive' },
    { nom: 'Batiment', modules: 'M03', code: 'AB1', responsable: 'Yassine Abid', status: 'Active' },
    { nom: 'Réseaux et Systèmes', modules: 'M04', code: 'Ré2', responsable: 'Adam Naciri', status: 'Inactive' },
  ]);

  const stats = [
    { label: 'Modulés Programmés', value: 40, trend: '94%' },
    { label: 'Dossiers Déposés', value: 25, trend: '40%' },
    { label: 'Conformés', value: 29, trend: '51%' },
  ];

  // تعديل القيم في الفورم
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setNewFiliere(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // فتح الفورم لإضافة أو تعديل
  const handleAjouter = () => {
    setNewFiliere({ nom: '', modules: '', code: '', responsable: '', status: true });
    setShowForm(true);
  };

  const handleEdit = (filiere) => {
    setNewFiliere({
      nom: filiere.nom,
      modules: filiere.modules,
      code: filiere.code,
      responsable: filiere.responsable,
      status: filiere.status === 'Active'
    });
    setShowForm(true);
  };

  const handleDelete = (code) => {
    setFilieres(prev => prev.filter(f => f.code !== code));
  };

  const handleSubmit = () => {
    setFilieres(prev => {
      const exist = prev.find(f => f.code === newFiliere.code);
      if (exist) {
        // تعديل
        return prev.map(f => f.code === newFiliere.code ? { ...newFiliere, status: newFiliere.status ? 'Active' : 'Inactive' } : f);
      } else {
        // إضافة
        return [...prev, { ...newFiliere, status: newFiliere.status ? 'Active' : 'Inactive' }];
      }
    });
    setShowForm(false);
    setNewFiliere({ nom: '', modules: '', code: '', responsable: '', status: true });
  };

  return (
    <div className="dashboard-wrapper">

      {/* ===== Sidebar ===== */}
      <aside className="sidebar">
        <div className="logo-section">
          <div className="logo-circle">
            <img src={logo} alt="logo" />
          </div>
          <span className="logo-text">CENTRE MIXTE</span>
        </div>

        <nav className="nav-menu">
          <Link to="/" className="nav-item active">
            <LayoutDashboard color="#ECF39E" size={20}/> Tableau de
          </Link>
          <Link to="/tableaude" className="nav-item">
            <FileText color="#ECF39E" size={20}/> Filéres
          </Link>
          <Link to="/modules" className="nav-item">
            <BookOpen color="#ECF39E" size={20}/> Modules
          </Link>
          <Link to="/affectations" className="nav-item">
            <UserPlus color="#ECF39E" size={20}/> Affectations
          </Link>
          <Link to="/statistique" className="nav-item">
            <BarChart3 color="#ECF39E" size={20}/> Statistiques
          </Link>
        </nav>

        <div className="sidebar-images">
          <img src={image19} alt="" />
          <img src={image18} alt="" />
        </div>

        <Link to="/login" className="nav-item"><LogOut size={20}/> Logout</Link>
       
      </aside>

      {/* ===== Main ===== */}
      <main className="main-content">

        {/* Header */}
        <header className="top-header">
          <div className="search-bar">
            <Search size={18} className="search-icon"/>
            <input type="text" placeholder="Search..." />
          </div>

          <div className="user-profile">
            <div className="notification-icon">
              <Bell size={20}/>
              <span className="notification-badge">0</span>
            </div>
            <div className="notification-icon">
              <MessageCircle size={20}/>
              <span className="notification-badge">0</span>
            </div>

            <img src="https://i.pravatar.cc/150?u=12" alt="admin" className="avatar"/>
            <div>
              <strong>Directeur</strong><br/>
              <small>OFPPT</small>
            </div>
          </div>
        </header>

        {/* Stats */}
        <section className="stats-overview">
          <h2 className="title-small">centre mixte de formation professionnelle agadir</h2>
          <h1 className="main-number">104</h1>

          <div className="stats-container">
            {stats.map((s, i) => (
              <div key={i} className="stat-card">
                <span className="stat-label">{s.label}</span>
                <div className="stat-footer">
                  <span className="stat-value">{s.value}</span>
                  <span className="trend-badge">
                    {s.trend} <TrendingUp size={14}/>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

      {/* Formulaire Modal Ajout/Modification */}
{showForm && (
  <div className="modal-overlay">
    <div className="modal-form">
      <button className="close-btn" onClick={() => setShowForm(false)}>×</button>
      <h3 className="title1">{filieres.find(f => f.code === newFiliere.code) ? "Modifier Filière" : "Ajouter Filière"}</h3>
      <input type="text" name="nom" placeholder="Nom" value={newFiliere.nom} onChange={handleChange} />
      <input type="text" name="modules" placeholder="Modules" value={newFiliere.modules} onChange={handleChange} />
      <input type="text" name="code" placeholder="Code" value={newFiliere.code} onChange={handleChange} />
      <input type="text" name="responsable" placeholder="Responsable" value={newFiliere.responsable} onChange={handleChange} />
      <label>
        Actif
        <input type="checkbox" name="status" checked={newFiliere.status} onChange={handleChange} />
      </label>
      <button className="save-btn" onClick={handleSubmit}>Enregistrer</button>
    </div>
  </div>
)}

        {/* Table */}
        <div className="table-container">
          <div className="table-header" >
            <h3>Gestion des Filières</h3>
            <button className="add-btn" style={{ backgroundColor: '#459D45', color: 'black' }} onClick={handleAjouter}>
              + Ajouter Filière
            </button>
          </div>

          <table className="custom-table">
            <thead>
              <tr>
                <th>Nom</th>
                <th>Modules</th>
                <th>Code</th>
                <th>Responsable</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filieres.map((f, i) => (
                <tr key={i}>
                  <td>{f.nom}</td>
                  <td>{f.modules}</td>
                  <td>{f.code}</td>
                  <td>{f.responsable}</td>
                  <td className={f.status === 'Active' ? 'status-active' : 'status-inactive'}>
                    {f.status}
                  </td>
                  <td>
                    <button className="edit-btn" onClick={() => handleEdit(f)}>Modifier</button>
                    <button className="delete-btn" onClick={() => handleDelete(f.code)}>Supprimer</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </main>
    </div>
  );
};

export default Tableaude;
