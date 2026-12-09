import { getAllJerseys } from '../models/jerseyModel.js';

export const listJerseys = async () => {
    return await getAllJerseys();
};