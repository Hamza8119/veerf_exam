import React, { useState } from 'react';
import { Link } from "react-router-dom";
import './Affectations.css';
import { 
  LayoutDashboard, FileText, BookOpen, UserPlus, 
  BarChart3, Search, Bell, LogOut, TrendingUp, MessageCircle
} from 'lucide-react';

import image19 from '../assets/image19.png';
import image18 from '../assets/image18.png';
import logo from '../assets/OFPPT.png';

const Affectations = () => {
  // Blocs forms
  const [responsableForm, setResponsableForm] = useState({ module: '', responsable: '' });
  const [verificateurForm, setVerificateurForm] = useState({ module: '', verificateur: '' });

  // Modules et formateurs
  const modules = [
    { nom: 'Development Digital', code: 'M01', groupe: 'S1' },
    { nom: 'Graphic Design', code: 'M02', groupe: 'S2' },
    { nom: 'Batiment', code: 'M03', groupe: 'S1' },
    { nom: 'Réseaux et Systèmes', code: 'M04', groupe: 'S2' },
  ];
  const stats = [
  { label: 'Modulés Programmés', value: 40, trend: '94%' },
  { label: 'Dossiers Déposés', value: 25, trend: '40%' },
  { label: 'Conformés', value: 29, trend: '51%' },
];

  const formateurs = ['Hamza Ibourk', 'Adam Naciri', 'Yassine Abid', 'Hamza Hamouch'];

  // Historique
  const [historique, setHistorique] = useState([]);

  // Handlers
  const handleResponsableChange = (e) => {
    const { name, value } = e.target;
    setResponsableForm(prev => ({ ...prev, [name]: value }));
  };
  const handleVerificateurChange = (e) => {
    const { name, value } = e.target;
    setVerificateurForm(prev => ({ ...prev, [name]: value }));
  };

  const addResponsable = () => {
    if (!responsableForm.module || !responsableForm.responsable) return;
    const index = historique.findIndex(h => h.module.includes(responsableForm.module));
    if (index >= 0) {
      const newHist = [...historique];
      newHist[index].responsable = responsableForm.responsable;
      newHist[index].statut = newHist[index].verificateur ? 'Affectation Responsable & Vérificateur' : 'Affectation Responsable Seule';
      setHistorique(newHist);
    } else {
      const mod = modules.find(m => m.code === responsableForm.module);
      setHistorique(prev => [
        ...prev,
        {
          module: `${mod.code} - ${mod.nom} (${mod.groupe})`,
          responsable: responsableForm.responsable,
          verificateur: '(Non Affecté)',
          date: new Date().toLocaleDateString(),
          statut: 'Affectation Responsable Seule'
        }
      ]);
    }
    setResponsableForm({ module: '', responsable: '' });
  };

  const addVerificateur = () => {
    if (!verificateurForm.module || !verificateurForm.verificateur) return;
    const index = historique.findIndex(h => h.module.includes(verificateurForm.module));
    if (index >= 0) {
      const newHist = [...historique];
      newHist[index].verificateur = verificateurForm.verificateur;
      newHist[index].statut = newHist[index].responsable ? 'Affectation Responsable & Vérificateur' : 'Affectation Vérificateur Ajoutée';
      setHistorique(newHist);
    } else {
      const mod = modules.find(m => m.code === verificateurForm.module);
      setHistorique(prev => [
        ...prev,
        {
          module: `${mod.code} - ${mod.nom} (${mod.groupe})`,
          responsable: '(Non Affecté)',
          verificateur: verificateurForm.verificateur,
          date: new Date().toLocaleDateString(),
          statut: 'Affectation Vérificateur Ajoutée'
        }
      ]);
    }
    setVerificateurForm({ module: '', verificateur: '' });
  };

  return (
    <div className="dashboard-wrapper">
      <aside className="sidebar">
        <div className="logo-section"><div className="logo-circle"><img src={logo} alt="logo" /></div><span className="logo-text">CENTRE MIXTE</span></div>
        <nav className="nav-menu">
          <Link to="/" className="nav-item active"><LayoutDashboard color="#ECF39E" size={20}/> Tableau de</Link>
          <Link to="/tableaude" className="nav-item"><FileText color="#ECF39E" size={20}/> Filéres</Link>
          <Link to="/modules" className="nav-item"><BookOpen color="#ECF39E" size={20}/> Modules</Link>
          <Link to="/affectations" className="nav-item"><UserPlus color="#ECF39E" size={20}/> Affectations</Link>
          <Link to="/statistique" className="nav-item"><BarChart3 color="#ECF39E" size={20}/> Statistiques</Link>
        </nav>
        <div className="sidebar-images"><img src={image19} alt="" /><img src={image18} alt="" /></div>
        <Link to="/login" className="nav-item"><LogOut size={20}/> Logout</Link>
        
      </aside>

      <main className="main-content">
        <header className="top-header">
          <div className="search-bar"><Search size={18} className="search-icon"/><input type="text" placeholder="Search..." /></div>
          <div className="user-profile">
            <div className="notification-icon"><Bell size={20}/><span className="notification-badge">0</span></div>
            <div className="notification-icon"><MessageCircle size={20}/><span className="notification-badge">0</span></div>
            <img src="https://i.pravatar.cc/150?u=12" alt="admin" className="avatar" />
            <div><strong>Directeur</strong><br/><small>OFPPT</small></div>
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
        <div className="affectations-page">
          <h1 className='h1-1'>Affectations Modules</h1>

          <div className="blocs-container">
            {/* Bloc Responsable */}
            <div className="bloc">
             <h2 className='h2-2'>Affecter Responsable</h2>
              <select className='inpt' name="module" value={responsableForm.module} onChange={handleResponsableChange}>
                <option value="">--Choisir Module--</option>
                {modules.map((m, i) => <option key={i} value={m.code}>{m.code} - {m.nom}</option>)}
              </select>
              <select className='inpt' name="responsable" value={responsableForm.responsable} onChange={handleResponsableChange}>
                <option value="">--Choisir Responsable--</option>
                {formateurs.map((f,i) => <option key={i} value={f}>{f}</option>)}
              </select>
              <button className='btn5' onClick={addResponsable}>Enregistrer l'Affectation Responsable</button>
            </div>

            {/* Bloc Vérificateur */}
            <div className="bloc">
              <h2 className='h2-2'>Affecter Vérificateur</h2>
              <select className='inpt' name="module" value={verificateurForm.module} onChange={handleVerificateurChange}>
                <option value="">--Choisir Module--</option>
                {modules.map((m,i) => <option key={i} value={m.code}>{m.code} - {m.nom}</option>)}
              </select>
              <select className='inpt' name="verificateur" value={verificateurForm.verificateur} onChange={handleVerificateurChange}>
                <option value="">--Choisir Vérificateur--</option>
                {formateurs.map((f,i) => <option key={i} value={f}>{f}</option>)}
              </select>
              <button className='btn5' onClick={addVerificateur}>Affecter Vérificateur</button>
            </div>
          </div>

          <div className="table-container">
            <h2 className='h2-4'>Historique des Affectations</h2>
            <div className='table-header'>
            
          <table className="custom-table">
            <thead>
              <tr>
                <th>Module</th>
                <th>Responsable</th>
                <th>Vérificateur</th>
                <th>Date d'Affectation</th>
                <th>Statut</th>
              </tr>
            </thead>
            <tbody>
              {historique.map((h,i) => (
                <tr key={i}>
                  <td>{h.module}</td>
                  <td>{h.responsable}</td>
                  <td>{h.verificateur}</td>
                  <td>{h.date}</td>
                  <td>{h.statut}</td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
            </div>
        </div>
      </main>
    </div>
  );
};

export default Affectations;
