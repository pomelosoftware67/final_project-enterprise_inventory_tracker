import Division from '../schemas/division.schema.js';

export const insertDivision = async (payload) => {
  const newRecord = await Division.create(payload);
  return newRecord;
};

export const retrieveAllDivisions = async () => {
  const records = await Division.find({});
  return records;
};

export const locateDivisionById = async (recordId) => {
  const foundRecord = await Division.findById(recordId);
  return foundRecord;
};

export const dropDivisionById = async (recordId) => {
  const outcome = await Division.deleteOne({ _id: recordId });
  return outcome;
};

export const modifyDivisionById = async (recordId, payload) => {
  const outcome = await Division.updateOne(
    { _id: recordId },
    { $set: payload },
    { runValidators: true }
  );
  return outcome;
};