import {
  insertOutlet,
  retrieveAllOutlets,
  locateOutletById,
  dropOutletById,
  modifyOutletById
} from '../operations/outlet.ops.js';

export const createOutlet = async (request, response) => {
  try {
    const newFacility = await insertOutlet(request.body);
    response.status(200).json({ outcome: 'success', message: 'Outlet established', payload: newFacility });
  } catch (err) {
    response.status(400).json({ outcome: 'rejected', issue: 'Establishment failed' });
  }
};

export const fetchOutlets = async (request, response) => {
  try {
    const locations = await retrieveAllOutlets();
    response.status(200).json({ outcome: 'success', payload: locations });
  } catch (err) {
    response.status(400).json({ outcome: 'rejected', issue: 'Data retrieval failed' });
  }
};

export const fetchOutletById = async (request, response) => {
  try {
    const facility = await locateOutletById(request.params.id);
    if (!facility) return response.status(404).json({ outcome: 'rejected', issue: 'Facility not found' });
    response.status(200).json({ outcome: 'success', payload: facility });
  } catch (err) {
    response.status(400).json({ outcome: 'rejected', issue: 'Data retrieval failed' });
  }
};

export const removeOutletById = async (request, response) => {
  try {
    const result = await dropOutletById(request.params.id);
    if (!result.deletedCount) return response.status(404).json({ outcome: 'rejected', issue: 'Facility not found' });
    response.status(200).json({ outcome: 'success', message: 'Facility decommissioned', payload: result });
  } catch (err) {
    response.status(400).json({ outcome: 'rejected', issue: 'Decommission failed' });
  }
};

export const editOutletById = async (request, response) => {
  try {
    const result = await modifyOutletById(request.params.id, request.body);
    if (!result) return response.status(404).json({ outcome: 'rejected', issue: 'Facility not found' });
    response.status(200).json({ outcome: 'success', message: 'Facility data modified', payload: result });
  } catch (err) {
    response.status(400).json({ outcome: 'rejected', issue: 'Modification failed' });
  }
};