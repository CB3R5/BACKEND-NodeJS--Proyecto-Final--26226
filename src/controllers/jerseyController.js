import { listJerseys, findJersey, addJersey, removeJersey } from '../services/jerseyService.js';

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

export const postJersey = async (req, res) => {
    try {
        const { name, size, color, price } = req.body ?? {};
        
        if (
            typeof name !== 'string' ||
            !name.trim() ||
            typeof size !== 'string' ||
            !size.trim() ||
            typeof color !== 'string' ||
            !color.trim() ||
            typeof price !== 'number' ||
            price <= 0
        ) {
            return res.status(400).json({ error: 'Datos inválidos para crear el jersey' });
        }

        const jersey = await addJersey({ name, size, color, price });

        res.status(201).json(jersey);
    } catch (error) {
        res.status(500).json({ error: 'Error al crear el jersey' });
    }
};

export const removeJerseyById = async (req, res) => {
    try {
        const jersey = await removeJersey(req.params.id);

        if (!jersey) {
            return res.status(404).json({ 
                error: 'Jersey no encontrado', 
            });
        }

        res.json({ message: 'Jersey eliminado correctamente',jersey, });
    } catch (error) {
        res.status(500).json({ error: 'Error al eliminar el jersey' });
    }
};