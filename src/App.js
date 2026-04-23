import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/dashboard';
import Clients from './pages/Clients';
import Sinistres from './pages/Sinistres';

function App() {
    return (
        <BrowserRouter>
            {/* Barre de navigation */}
            <nav style={{
                background: '#1B4F72',
                padding: '15px 30px',
                display: 'flex',
                alignItems: 'center',
                gap: '30px'
            }}>
                <span style={{ 
                    color: 'white', 
                    fontWeight: 'bold', 
                    fontSize: '20px' 
                }}>
                    🏢 Gestion des Sinistres
                </span>
                <Link to="/" style={{ 
                    color: 'white', 
                    textDecoration: 'none',
                    padding: '8px 15px',
                    borderRadius: '5px',
                    background: 'rgba(255,255,255,0.2)'
                }}>
                    📊 Tableau de bord
                </Link>
                <Link to="/clients" style={{ 
                    color: 'white', 
                    textDecoration: 'none',
                    padding: '8px 15px',
                    borderRadius: '5px',
                    background: 'rgba(255,255,255,0.2)'
                }}>
                    👥 Clients
                </Link>
                <Link to="/sinistres" style={{ 
                    color: 'white', 
                    textDecoration: 'none',
                    padding: '8px 15px',
                    borderRadius: '5px',
                    background: 'rgba(255,255,255,0.2)'
                }}>
                    🗂️ Sinistres
                </Link>
            </nav>

            {/* Contenu des pages */}
            <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/clients" element={<Clients />} />
                <Route path="/sinistres" element={<Sinistres />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;