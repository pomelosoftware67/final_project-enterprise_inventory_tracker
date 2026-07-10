import {
  insertRegistryRecord,
  retrieveAllRegistryRecords,
  locateRegistryById,
  dropRegistryById,
  modifyRegistryById
} from '../operations/registry.ops.js';

export const createRegistryRecord = async (request, response) => {
  try {
    const entry = await insertRegistryRecord(request.body);
    response.status(200).json({ outcome: 'success', message: 'Registry recorded', payload: entry });
  } catch (err) {
    response.status(400).json({ outcome: 'rejected', issue: 'Recording failed' });
  }
};

export const fetchRegistryRecords = async (request, response) => {
  try {
    const log = await retrieveAllRegistryRecords();
    response.status(200).json({ outcome: 'success', payload: log });
  } catch (err) {
    response.status(400).json({ outcome: 'rejected', issue: 'Log fetch failed' });
  }
};

export const fetchRegistryById = async (request, response) => {
  try {
    const logEntry = await locateRegistryById(request.params.id);
    if (!logEntry) return response.status(404).json({ outcome: 'rejected', issue: 'Entry missing' });
    response.status(200).json({ outcome: 'success', payload: logEntry });
  } catch (err) {
    response.status(400).json({ outcome: 'rejected', issue: 'Entry fetch failed' });
  }
};

export const removeRegistryById = async (request, response) => {
  try {
    const removed = await dropRegistryById(request.params.id);
    if (!removed.deletedCount) return response.status(404).json({ outcome: 'rejected', issue: 'Entry missing' });
    response.status(200).json({ outcome: 'success', message: 'Entry dropped', payload: removed });
  } catch (err) {
    response.status(400).json({ outcome: 'rejected', issue: 'Drop failed' });
  }
};

export const editRegistryById = async (request, response) => {
  try {
    const adjusted = await modifyRegistryById(request.params.id, request.body);
    if (!adjusted) return response.status(404).json({ outcome: 'rejected', issue: 'Entry missing' });
    response.status(200).json({ outcome: 'success', message: 'Entry adjusted', payload: adjusted });
  } catch (err) {
    response.status(400).json({ outcome: 'rejected', issue: 'Adjustment failed' });
  }
};