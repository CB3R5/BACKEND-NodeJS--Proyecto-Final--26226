import { listJerseys, findJersey } from '../services/jerseyService.js';

export const getJerseys = async (req, res) => {
    try {
        const jerseys = await listJerseys();
        res.json(jerseys);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener jerseys'});
    }   
};

export const getJersey = async (req, res) => {
    try {
        const jersey = await findJersey(req.params.id);

        if (!jersey) {
            return res.status(404).json({ 
                error: 'Jersey no encontrado', 
            });
        }

        res.json(jersey);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener el jersey' });
    }  
};