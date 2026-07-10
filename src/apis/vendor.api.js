import {
  insertVendor,
  retrieveAllVendors,
  locateVendorById,
  modifyVendorById
} from '../operations/vendor.ops.js';

export const createVendor = async (request, response) => {
  try {
    const partner = await insertVendor(request.body);
    response.status(200).json({ outcome: 'success', message: 'Vendor added successfully' });
  } catch (err) {
    response.status(400).json({ outcome: 'rejected', issue: 'Could not add vendor', details: err.message });
  }
};

export const fetchVendors = async (request, response) => {
  try {
    const partners = await retrieveAllVendors();
    response.status(200).json({ outcome: 'success', payload: partners });
  } catch (err) {
    response.status(400).json({ outcome: 'rejected', issue: 'Failed to retrieve vendor list' });
  }
};

export const fetchVendorById = async (request, response) => {
  try {
    const targetId = request.params.id;
    const partner = await locateVendorById(targetId);

    if (!partner) {
      return response.status(404).json({ outcome: 'rejected', issue: 'No vendor matches this ID' });
    }

    response.status(200).json({ outcome: 'success', payload: partner });
  } catch (err) {
    response.status(400).json({ outcome: 'rejected', issue: 'Search failed' });
  }
};

export const editVendor = async (request, response) => {
  try {
    const targetId = request.params.id;
    const updateResult = await modifyVendorById(targetId, request.body);

    if (!updateResult.nModified && !updateResult.modifiedCount) {
      return response.status(400).json({ outcome: 'rejected', issue: 'No modifications made to vendor' });
    }

    response.status(200).json({ outcome: 'success', message: 'Vendor properties updated' });
  } catch (err) {
    response.status(400).json({ outcome: 'rejected', issue: 'Modification process failed' });
  }
};