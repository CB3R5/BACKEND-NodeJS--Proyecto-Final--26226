import { getAllJerseys, getJerseyById } from '../models/jerseyModel.js';

export const listJerseys = async () => {
    return await getAllJerseys();
};

export const findJersey = async (id) => {
    return await getJerseyById(id);
};