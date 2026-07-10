import {
  insertDivision,
  retrieveAllDivisions,
  locateDivisionById,
  dropDivisionById,
  modifyDivisionById
} from '../operations/division.ops.js';

export const createDivision = async (request, response) => {
  try {
    const record = await insertDivision(request.body);
    response.status(200).json({ outcome: 'success', message: 'Division initialized', payload: record });
  } catch (err) {
    response.status(400).json({ outcome: 'rejected', issue: "Could not initialize division" });
  }
};

export const fetchDivisions = async (request, response) => {
  try {
    const collection = await retrieveAllDivisions();
    response.status(200).json({ outcome: 'success', payload: collection });
  } catch (err) {
    response.status(400).json({ outcome: 'rejected', issue: "Fetch error" });
  }
};

export const fetchDivisionById = async (request, response) => {
  try {
    const target = await locateDivisionById(request.params.id);
    if (!target) return response.status(404).json({ outcome: 'rejected', issue: 'Record unavailable' });
    response.status(200).json({ outcome: 'success', payload: target });
  } catch (err) {
    response.status(400).json({ outcome: 'rejected', issue: "Fetch error" });
  }
};

export const removeDivisionById = async (request, response) => {
  try {
    const removal = await dropDivisionById(request.params.id);
    if (!removal.deletedCount) return response.status(404).json({ outcome: 'rejected', issue: 'Record unavailable' });
    response.status(200).json({ outcome: 'success', message: 'Division purged', payload: removal });
  } catch (err) {
    response.status(400).json({ outcome: 'rejected', issue: "Purge failed" });
  }
};

export const editDivisionById = async (request, response) => {
  try {
    const modified = await modifyDivisionById(request.params.id, request.body);
    if (!modified) return response.status(404).json({ outcome: 'rejected', issue: 'Record unavailable' });
    response.status(200).json({ outcome: 'success', message: 'Division patched', payload: modified });
  } catch (err) {
    response.status(400).json({ outcome: 'rejected', issue: "Patch failed" });
  }
};