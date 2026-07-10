import Label from '../schemas/label.schema.js';

export const retrieveAllLabels = async () => {
  const records = await Label.find({}).populate('catalog');
  return records;
};

export const insertLabel = async (payload) => {
  const newRecord = await Label.create(payload);
  return newRecord;
};

export const locateLabelById = async (recordId) => {
  const foundRecord = await Label.findById(recordId);
  return foundRecord;
};

export const dropLabelById = async (recordId) => {
  const outcome = await Label.deleteOne({ _id: recordId });
  return outcome;
};

export const modifyLabelById = async (recordId, payload) => {
  const outcome = await Label.updateOne(
    { _id: recordId },
    { $set: payload },
    { runValidators: true }
  );
  return outcome;
};