import Outlet from '../schemas/outlet.schema.js';

export const insertOutlet = async (payload) => {
  const newRecord = await Outlet.create(payload);
  return newRecord;
};

export const retrieveAllOutlets = async () => {
  const records = await Outlet.find({});
  return records;
};

export const locateOutletById = async (recordId) => {
  const foundRecord = await Outlet.findById(recordId);
  return foundRecord;
};

export const dropOutletById = async (recordId) => {
  const outcome = await Outlet.deleteOne({ _id: recordId });
  return outcome;
};

export const modifyOutletById = async (recordId, payload) => {
  const outcome = await Outlet.updateOne(
    { _id: recordId },
    { $set: payload },
    { runValidators: true }
  );
  return outcome;
};