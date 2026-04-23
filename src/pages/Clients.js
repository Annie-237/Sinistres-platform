import React, { useState, useEffect } from 'react';
import { getClients, createClient, deleteClient } from '../services/api';

function Clients() {
    const [clients, setClients] = useState([]);
    const [nouveau, setNouveau] = useState({
        nom: '', prenom: '', email: '', 
        telephone: '', adresse: ''
    });

    useEffect(() => {
        chargerClients();
    }, []);

    const chargerClients = async () => {
        const response = await getClients();
        setClients(response.data);
    };

    const ajouterClient = async (e) => {
        e.preventDefault();
        await createClient(nouveau);
        setNouveau({ nom: '', prenom: '', email: '', 
            telephone: '', adresse: '' });
        chargerClients();
    };

    const supprimerClient = async (id) => {
        await deleteClient(id);
        chargerClients();
    };

    return (
        <div style={{ padding: '20px' }}>
            <h1>👥 Gestion des Clients</h1>

            {/* Formulaire d'ajout */}
            <div style={{ 
                background: '#f5f5f5', 
                padding: '20px', 
                borderRadius: '8px',
                marginBottom: '30px' 
            }}>
                <h2>Ajouter un client</h2>
                <form onSubmit={ajouterClient}>
                    <input
                        placeholder="Nom"
                        value={nouveau.nom}
                        onChange={e => setNouveau({
                            ...nouveau, nom: e.target.value
                        })}
                        style={{ margin: '5px', padding: '8px' }}
                    />
                    <input
                        placeholder="Prénom"
                        value={nouveau.prenom}
                        onChange={e => setNouveau({
                            ...nouveau, prenom: e.target.value
                        })}
                        style={{ margin: '5px', padding: '8px' }}
                    />
                    <input
                        placeholder="Email"
                        value={nouveau.email}
                        onChange={e => setNouveau({
                            ...nouveau, email: e.target.value
                        })}
                        style={{ margin: '5px', padding: '8px' }}
                    />
                    <input
                        placeholder="Téléphone"
                        value={nouveau.telephone}
                        onChange={e => setNouveau({
                            ...nouveau, telephone: e.target.value
                        })}
                        style={{ margin: '5px', padding: '8px' }}
                    />
                    <input
                        placeholder="Adresse"
                        value={nouveau.adresse}
                        onChange={e => setNouveau({
                            ...nouveau, adresse: e.target.value
                        })}
                        style={{ margin: '5px', padding: '8px' }}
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
                        ➕ Ajouter
                    </button>
                </form>
            </div>

            {/* Liste des clients */}
            <h2>Liste des clients ({clients.length})</h2>
            <table style={{ 
                width: '100%', 
                borderCollapse: 'collapse' 
            }}>
                <thead>
                    <tr style={{ background: '#1B4F72', color: 'white' }}>
                        <th style={{ padding: '10px' }}>ID</th>
                        <th style={{ padding: '10px' }}>Nom</th>
                        <th style={{ padding: '10px' }}>Prénom</th>
                        <th style={{ padding: '10px' }}>Email</th>
                        <th style={{ padding: '10px' }}>Téléphone</th>
                        <th style={{ padding: '10px' }}>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {clients.map(client => (
                        <tr key={client.id} style={{ 
                            borderBottom: '1px solid #ddd' 
                        }}>
                            <td style={{ padding: '10px' }}>{client.id}</td>
                            <td style={{ padding: '10px' }}>{client.nom}</td>
                            <td style={{ padding: '10px' }}>{client.prenom}</td>
                            <td style={{ padding: '10px' }}>{client.email}</td>
                            <td style={{ padding: '10px' }}>{client.telephone}</td>
                            <td style={{ padding: '10px' }}>
                                <button
                                    onClick={() => supprimerClient(client.id)}
                                    style={{ 
                                        padding: '5px 10px',
                                        background: 'red',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '5px',
                                        cursor: 'pointer'
                                    }}
                                >
                                    🗑️ Supprimer
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Clients;