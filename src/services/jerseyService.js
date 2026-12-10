import { getAllJerseys, getJerseyById, createJersey, deleteJersey } from '../models/jerseyModel.js';

export const listJerseys = async () => {
    return await getAllJerseys();
};

export const findJersey = async (id) => {
    return await getJerseyById(id);
};

export const addJersey = async (Data) => {
    return await createJersey(Data);
};

export const removeJersey = async (id) => {
    return await deleteJersey(id);
};
