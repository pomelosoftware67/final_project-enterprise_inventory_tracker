import Registry from '../schemas/registry.schema.js';

export const insertRegistryRecord = async (payload) => {
  const newRecord = await Registry.create(payload);
  return newRecord;
};

export const retrieveAllRegistryRecords = async () => {
  const records = await Registry.find({});
  return records;
};

export const locateRegistryById = async (recordId) => {
  const foundRecord = await Registry.findById(recordId);
  return foundRecord;
};

export const dropRegistryById = async (recordId) => {
  const outcome = await Registry.deleteOne({ _id: recordId });
  return outcome;
};

export const modifyRegistryById = async (recordId, payload) => {
  const outcome = await Registry.updateOne(
    { _id: recordId },
    { $set: payload },
    { runValidators: true }
  );
  return outcome;
};