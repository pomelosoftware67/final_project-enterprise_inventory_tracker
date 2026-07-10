import { 
  insertLabel, 
  retrieveAllLabels, 
  locateLabelById, 
  dropLabelById, 
  modifyLabelById 
} from '../operations/label.ops.js';

export const createLabel = async (request, response) => {
  try {
    const freshRecord = await insertLabel(request.body);
    response.status(200).json({
      outcome: 'success',
      message: 'Label generated successfully',
      payload: freshRecord
    });
  } catch (err) {
    response.status(400).json({
      outcome: 'rejected',
      issue: "Unable to generate the label",
      details: err.message
    });
  }
};

export const fetchLabels = async (request, response) => {
  try {
    const list = await retrieveAllLabels();
    response.status(200).json({
      outcome: 'success',
      payload: list
    });
  } catch (err) {
    response.status(400).json({ outcome: 'rejected', issue: "Failed to fetch labels" });
  }
};

export const fetchLabelById = async (request, response) => {
  try {
    const target = await locateLabelById(request.params.id);
    if (!target) {
      return response.status(404).json({ outcome: 'rejected', issue: 'Label not found' });
    }
    response.status(200).json({ outcome: 'success', payload: target });
  } catch (err) {
    response.status(400).json({ outcome: 'rejected', issue: "Failed to fetch label" });
  }
};

export const removeLabelById = async (request, response) => {
  try {
    const removal = await dropLabelById(request.params.id);
    if (!removal.deletedCount) {
      return response.status(404).json({ outcome: 'rejected', issue: 'Label not found' });
    }
    response.status(200).json({
      outcome: 'success',
      message: 'Label eliminated',
      payload: removal
    });
  } catch (err) {
    response.status(400).json({ outcome: 'rejected', issue: "Removal failed" });
  }
};

export const editLabelById = async (request, response) => {
  try {
    const updated = await modifyLabelById(request.params.id, request.body);
    if (!updated) {
      return response.status(404).json({ outcome: 'rejected', issue: 'Label not found' });
    }
    response.status(200).json({
      outcome: 'success',
      message: 'Label updated successfully',
      payload: updated
    });
  } catch (err) {
    response.status(400).json({ outcome: 'rejected', issue: "Update failed" });
  }
};