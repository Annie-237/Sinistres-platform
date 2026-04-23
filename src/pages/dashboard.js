import React, { useState, useEffect } from 'react';
import { getClients, getSinistres, getCourtiers } from '../services/api';

function Dashboard() {
    const [stats, setStats] = useState({
        totalClients: 0,
        totalSinistres: 0,
        totalCourtiers: 0,
        enAttente: 0,
        enTraitement: 0,
        resolus: 0,
        refuses: 0
    });

    useEffect(() => {
        chargerStats();
    }, []);

    const chargerStats = async () => {
        const [clients, sinistres, courtiers] = await Promise.all([
            getClients(),
            getSinistres(),
            getCourtiers()
        ]);

        const s = sinistres.data;
        setStats({
            totalClients: clients.data.length,
            totalSinistres: s.length,
            totalCourtiers: courtiers.data.length,
            enAttente: s.filter(x => x.statut === 'En attente').length,
            enTraitement: s.filter(x => x.statut === 'En traitement').length,
            resolus: s.filter(x => x.statut === 'Résolu').length,
            refuses: s.filter(x => x.statut === 'Refusé').length
        });
    };

    const Carte = ({ titre, valeur, couleur, emoji }) => (
        <div style={{
            background: couleur,
            color: 'white',
            padding: '25px',
            borderRadius: '10px',
            textAlign: 'center',
            minWidth: '150px',
            flex: 1
        }}>
            <div style={{ fontSize: '40px' }}>{emoji}</div>
            <div style={{ fontSize: '36px', fontWeight: 'bold' }}>
                {valeur}
            </div>
            <div style={{ fontSize: '14px', marginTop: '5px' }}>
                {titre}
            </div>
        </div>
    );

    return (
        <div style={{ padding: '20px' }}>
            <h1>📊 Tableau de bord</h1>

            {/* Statistiques générales */}
            <h2>Vue générale</h2>
            <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                <Carte 
                    titre="Clients" 
                    valeur={stats.totalClients} 
                    couleur="#1B4F72" 
                    emoji="👥" 
                />
                <Carte 
                    titre="Sinistres" 
                    valeur={stats.totalSinistres} 
                    couleur="#2E86C1" 
                    emoji="🗂️" 
                />
                <Carte 
                    titre="Courtiers" 
                    valeur={stats.totalCourtiers} 
                    couleur="#1A5276" 
                    emoji="👔" 
                />
            </div>

            {/* Statuts des sinistres */}
            <h2 style={{ marginTop: '30px' }}>Statuts des sinistres</h2>
            <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                <Carte 
                    titre="En attente" 
                    valeur={stats.enAttente} 
                    couleur="#FFA500" 
                    emoji="⏳" 
                />
                <Carte 
                    titre="En traitement" 
                    valeur={stats.enTraitement} 
                    couleur="#2980B9" 
                    emoji="🔄" 
                />
                <Carte 
                    titre="Résolus" 
                    valeur={stats.resolus} 
                    couleur="green" 
                    emoji="✅" 
                />
                <Carte 
                    titre="Refusés" 
                    valeur={stats.refuses} 
                    couleur="red" 
                    emoji="❌" 
                />
            </div>
        </div>
    );
}

export default Dashboard;