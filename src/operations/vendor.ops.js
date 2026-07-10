import Vendor from '../schemas/vendor.schema.js';

export const insertVendor = async (payload) => {
  const newRecord = await Vendor.create(payload);
  return newRecord;
};

export const retrieveAllVendors = async () => {
  const records = await Vendor.find({}).populate('labelInfo.referenceId');
  return records;
};

export const locateVendorById = async (recordId) => {
  const foundRecord = await Vendor.findOne({ _id: recordId });
  return foundRecord;
};

export const modifyVendorById = async (recordId, payload) => {
  const outcome = await Vendor.updateOne(
    { _id: recordId },
    payload,
    { runValidators: true }
  );
  return outcome;
};