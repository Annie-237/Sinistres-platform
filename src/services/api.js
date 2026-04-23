import axios from 'axios';

const API_URL = 'https://localhost:7016/api';

// ---- CLIENTS ----
export const getClients = () => 
    axios.get(`${API_URL}/clients`);

export const getClient = (id) => 
    axios.get(`${API_URL}/clients/${id}`);

export const createClient = (client) => 
    axios.post(`${API_URL}/clients`, client);

export const updateClient = (id, client) => 
    axios.put(`${API_URL}/clients/${id}`, client);

export const deleteClient = (id) => 
    axios.delete(`${API_URL}/clients/${id}`);

// ---- SINISTRES ----
export const getSinistres = () => 
    axios.get(`${API_URL}/sinistres`);

export const getSinistre = (id) => 
    axios.get(`${API_URL}/sinistres/${id}`);

export const getSinistresByClient = (clientId) => 
    axios.get(`${API_URL}/sinistres/client/${clientId}`);

export const createSinistre = (sinistre) => 
    axios.post(`${API_URL}/sinistres`, sinistre);

export const updateStatut = (id, statut) => 
    axios.put(`${API_URL}/sinistres/${id}/statut`, 
        JSON.stringify(statut), 
        { headers: { 'Content-Type': 'application/json' }}
    );

export const deleteSinistre = (id) => 
    axios.delete(`${API_URL}/sinistres/${id}`);

// ---- COURTIERS ----
export const getCourtiers = () => 
    axios.get(`${API_URL}/courtiers`);

export const createCourtier = (courtier) => 
    axios.post(`${API_URL}/courtiers`, courtier);

export const updateCourtier = (id, courtier) => 
    axios.put(`${API_URL}/courtiers/${id}`, courtier);

export const deleteCourtier = (id) => 
    axios.delete(`${API_URL}/courtiers/${id}`);