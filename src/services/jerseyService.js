import { getAllJerseys, getJerseyById, createJersey } from '../models/jerseyModel.js';

export const listJerseys = async () => {
    return await getAllJerseys();
};

export const findJersey = async (id) => {
    return await getJerseyById(id);
};

export const addJersey = async (Data) => {
    return await createJersey(Data);
};