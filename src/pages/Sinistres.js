import React, { useState, useEffect } from 'react';
import { getSinistres, createSinistre, 
         deleteSinistre, updateStatut } from '../services/api';

function Sinistres() {
    const [sinistres, setSinistres] = useState([]);
    const [nouveau, setNouveau] = useState({
        type: '', description: '', 
        dateSinistre: '', clientId: ''
    });

    useEffect(() => {
        chargerSinistres();
    }, []);

    const chargerSinistres = async () => {
        const response = await getSinistres();
        setSinistres(response.data);
    };

    const ajouterSinistre = async (e) => {
        e.preventDefault();
        await createSinistre(nouveau);
        setNouveau({ type: '', description: '', 
            dateSinistre: '', clientId: '' });
        chargerSinistres();
    };

    const changerStatut = async (id, statut) => {
        await updateStatut(id, statut);
        chargerSinistres();
    };

    const supprimerSinistre = async (id) => {
        await deleteSinistre(id);
        chargerSinistres();
    };

    const couleurStatut = (statut) => {
        switch(statut) {
            case 'En attente': return '#FFA500';
            case 'En traitement': return '#1B4F72';
            case 'Résolu': return 'green';
            case 'Refusé': return 'red';
            default: return 'gray';
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            <h1>🗂️ Gestion des Sinistres</h1>

            {/* Formulaire d'ajout */}
            <div style={{ 
                background: '#f5f5f5', 
                padding: '20px', 
                borderRadius: '8px',
                marginBottom: '30px' 
            }}>
                <h2>Déclarer un sinistre</h2>
                <form onSubmit={ajouterSinistre}>
                    <input
                        placeholder="Type (ex: Dégât d'eau)"
                        value={nouveau.type}
                        onChange={e => setNouveau({
                            ...nouveau, type: e.target.value
                        })}
                        style={{ margin: '5px', padding: '8px', width: '200px' }}
                    />
                    <input
                        placeholder="Description"
                        value={nouveau.description}
                        onChange={e => setNouveau({
                            ...nouveau, description: e.target.value
                        })}
                        style={{ margin: '5px', padding: '8px', width: '250px' }}
                    />
                    <input
                        type="date"
                        value={nouveau.dateSinistre}
                        onChange={e => setNouveau({
                            ...nouveau, dateSinistre: e.target.value
                        })}
                        style={{ margin: '5px', padding: '8px' }}
                    />
                    <input
                        placeholder="ID du client"
                        type="number"
                        value={nouveau.clientId}
                        onChange={e => setNouveau({
                            ...nouveau, clientId: e.target.value
                        })}
                        style={{ margin: '5px', padding: '8px', width: '100px' }}
                    />
                    <br/>
                    <button 
                        type="submit"
                        style={{ 
                            margin: '10px 5px',
                            padding: '10px 20px',
                            background: '#1B4F72',
                            color: 'white',
                            border: 'none',
                            borderRadius: '5px',
                            cursor: 'pointer'
                        }}
                    >
                        ➕ Déclarer
                    </button>
                </form>
            </div>

            {/* Liste des sinistres */}
            <h2>Liste des sinistres ({sinistres.length})</h2>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr style={{ background: '#1B4F72', color: 'white' }}>
                        <th style={{ padding: '10px' }}>ID</th>
                        <th style={{ padding: '10px' }}>Type</th>
                        <th style={{ padding: '10px' }}>Description</th>
                        <th style={{ padding: '10px' }}>Date</th>
                        <th style={{ padding: '10px' }}>Client</th>
                        <th style={{ padding: '10px' }}>Statut</th>
                        <th style={{ padding: '10px' }}>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {sinistres.map(sinistre => (
                        <tr key={sinistre.id} style={{ 
                            borderBottom: '1px solid #ddd' 
                        }}>
                            <td style={{ padding: '10px' }}>{sinistre.id}</td>
                            <td style={{ padding: '10px' }}>{sinistre.type}</td>
                            <td style={{ padding: '10px' }}>{sinistre.description}</td>
                            <td style={{ padding: '10px' }}>
                                {new Date(sinistre.dateSinistre)
                                    .toLocaleDateString('fr-CA')}
                            </td>
                            <td style={{ padding: '10px' }}>
                                {sinistre.client ? 
                                    `${sinistre.client.nom} ${sinistre.client.prenom}` 
                                    : sinistre.clientId}
                            </td>
                            <td style={{ padding: '10px' }}>
                                <span style={{
                                    padding: '5px 10px',
                                    borderRadius: '15px',
                                    background: couleurStatut(sinistre.statut),
                                    color: 'white',
                                    fontSize: '12px'
                                }}>
                                    {sinistre.statut}
                                </span>
                            </td>
                            <td style={{ padding: '10px' }}>
                                <select
                                    onChange={e => changerStatut(
                                        sinistre.id, e.target.value
                                    )}
                                    defaultValue=""
                                    style={{ margin: '3px', padding: '5px' }}
                                >
                                    <option value="" disabled>
                                        Changer statut
                                    </option>
                                    <option>En attente</option>
                                    <option>En traitement</option>
                                    <option>Résolu</option>
                                    <option>Refusé</option>
                                </select>
                                <button
                                    onClick={() => supprimerSinistre(sinistre.id)}
                                    style={{ 
                                        padding: '5px 10px',
                                        background: 'red',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '5px',
                                        cursor: 'pointer'
                                    }}
                                >
                                    🗑️
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Sinistres;