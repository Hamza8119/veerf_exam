import React, { useState } from 'react';
import { Link } from "react-router-dom";
import './Modules.css';
import { 
  LayoutDashboard, FileText, BookOpen, UserPlus, 
  BarChart3, Search, Bell, LogOut, TrendingUp, MessageCircle
} from 'lucide-react';

import image19 from '../assets/image19.png';
import image18 from '../assets/image18.png';
import logo from '../assets/OFPPT.png';

const Modules = () => {
  const [showForm, setShowForm] = useState(false);
  const [newFiliere, setNewFiliere] = useState({
    nom: '',
    modules: '',
    semestre: '',
    responsable: '',
    verificateur: '',
    status: true,
  });

  const [filieres, setFilieres] = useState([
    { nom: 'Development Digital', modules: 'M01', semestre: 'S1', responsable: 'Hamza Ibourk', verificateur:'Mm.Y', status: 'Active' },
    { nom: 'Graphic Design', modules: 'M02', semestre: 'S2', responsable: 'Hamza Hamouch', verificateur:'Mm.Y', status: 'Active' },
    { nom: 'Batiment', modules: 'M03', semestre: 'S1', responsable: 'Yassine Abid', verificateur:'Mm.Y', status: 'Inactive' },
    { nom: 'Réseaux et Systèmes', modules: 'M04', semestre: 'S2', responsable: 'Adam Naciri', verificateur:'Mm.Y', status: 'Inactive' },
  ]);

  const stats = [
    { label: 'Modulés Programmés', value: 40, trend: '94%' },
    { label: 'Dossiers Déposés', value: 25, trend: '40%' },
    { label: 'Conformés', value: 29, trend: '51%' },
  ];

  // تغيير القيم في الفورم
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setNewFiliere(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // فتح الفورم لإضافة
  const handleAjouter = () => {
    setNewFiliere({
      nom: '',
      modules: '',
      semestre: '',
      responsable: '',
      verificateur: '',
      status: true,
    });
    setShowForm(true);
  };

  // فتح الفورم لتعديل
  const handleEdit = (filiere) => {
    setNewFiliere({
      nom: filiere.nom,
      modules: filiere.modules,
      semestre: filiere.semestre,
      responsable: filiere.responsable,
      verificateur: filiere.verificateur,
      status: filiere.status === 'Active',
    });
    setShowForm(true);
  };

  // حذف الفيليرة
  const handleDelete = (nom) => {
    setFilieres(prev => prev.filter(f => f.nom !== nom));
  };

  // حفظ الإضافة أو التعديل
  const handleSubmit = () => {
    setFilieres(prev => {
      const exist = prev.find(f => f.nom === newFiliere.nom);
      if (exist) {
        // تعديل
        return prev.map(f => f.nom === newFiliere.nom 
          ? { ...newFiliere, status: newFiliere.status ? 'Active' : 'Inactive' } 
          : f);
      } else {
        // إضافة
        return [...prev, { ...newFiliere, status: newFiliere.status ? 'Active' : 'Inactive' }];
      }
    });
    setShowForm(false);
    setNewFiliere({
      nom: '',
      modules: '',
      semestre: '',
      responsable: '',
      verificateur: '',
      status: true,
    });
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

        {/* Table */}
        <div className="table-container">
          <div className="table-header">
            <h3>Gestion des Modules</h3>
            <button className="add-btn" style={{ backgroundColor: '#459D45', color: 'black' }} onClick={handleAjouter}>
              + Affecter Modules
            </button>
          </div>

          <table className="custom-table">
            <thead>
              <tr>
                <th>Nom</th>
                <th>Modules</th>
                <th>Semestre</th>
                <th>Responsable</th>
                <th>Verificateur</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filieres.map((f, i) => (
                <tr key={i}>
                  <td>{f.nom}</td>
                  <td>{f.modules}</td>
                  <td>{f.semestre}</td>
                  <td>{f.responsable}</td>
                  <td>{f.verificateur}</td>
                  <td className={f.status === 'Active' ? 'status-active' : 'status-inactive'}>
                    {f.status}
                  </td>
                  <td>
                    <button className="edit-btn1" onClick={() => handleEdit(f)}>Edit</button>
                    <button className="delete-btn1" onClick={() => handleDelete(f.nom)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Formulaire Ajouter/Modifier */}
        {showForm && (
             <div className="modal-overlay">
          <div className="modal-form">
            <h3 className='title1'>{newFiliere.nom ? 'Modifier Filiere' : 'Ajouter Filiere'}</h3>
            <input 
              type="text" 
              name="nom" 
              placeholder="Nom Filiere" 
              value={newFiliere.nom} 
              onChange={handleChange} 
            />
            <input 
              type="text" 
              name="modules" 
              placeholder="Modules" 
              value={newFiliere.modules} 
              onChange={handleChange} 
            />
            <input 
              type="text" 
              name="semestre" 
              placeholder="Semestre" 
              value={newFiliere.semestre} 
              onChange={handleChange} 
            />
            <input 
              type="text" 
              name="responsable" 
              placeholder="Responsable" 
              value={newFiliere.responsable} 
              onChange={handleChange} 
            />
            <input 
              type="text" 
              name="verificateur" 
              placeholder="Verificateur" 
              value={newFiliere.verificateur} 
              onChange={handleChange} 
            />
            <label>
              Active: 
              <input 
                type="checkbox" 
                name="status" 
                checked={newFiliere.status} 
                onChange={handleChange} 
              />
            </label>
            <button onClick={handleSubmit} className='save-btn'>Enregistrer</button>
            <button onClick={() => setShowForm(false)} className='save-btn2'>Annuler</button>
          </div>
          </div>
        )}

      </main>
    </div>
  );
};

export default Modules;
