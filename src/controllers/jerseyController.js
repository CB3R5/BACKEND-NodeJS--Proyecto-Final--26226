import { listJerseys } from '../services/jerseyService.js';

export const getJerseys = async (req, res) => {
    try {
        const jerseys = await listJerseys();
        res.json(jerseys);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener jerseys'});
    }   
};