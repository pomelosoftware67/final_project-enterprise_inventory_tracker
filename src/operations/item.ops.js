import Item from '../schemas/item.schema.js';
import Label from '../schemas/label.schema.js';

export const retrieveItems = async (searchFilters, displayQueries) => {
  const fetchedItems = await Item.find(searchFilters)
    .skip(displayQueries.skip)
    .limit(displayQueries.limit)
    .select(displayQueries.fields)
    .sort(displayQueries.sortBy);

  const aggregateCount = await Item.countDocuments(searchFilters);
  const totalPages = Math.ceil(aggregateCount / displayQueries.limit);
  
  return { aggregateCount, totalPages, fetchedItems };
};

export const locateItemById = async (recordId) => {
  const itemRecord = await Item.findById(recordId);
  return itemRecord;
};

export const insertItem = async (payload) => {
  const newItem = await Item.create(payload);
  
  // Update the corresponding Label to include this new Item in its catalog
  const { _id: itemRefId, labelInfo } = newItem;
  await Label.updateOne(
    { _id: labelInfo.referenceId },
    { $push: { catalog: itemRefId } }
  );
  
  return newItem;
};

export const modifyItem = async (recordId, payload) => {
  const outcome = await Item.updateOne(
    { _id: recordId },
    { $set: payload },
    { runValidators: true }
  );
  return outcome;
};

export const massModifyItems = async (payload) => {
  const updateTasks = payload.ids.map(entry => 
    Item.updateOne({ _id: entry.id }, entry.data)
  );
  const outcomes = await Promise.all(updateTasks);
  return outcomes;
};

export const dropItemById = async (recordId) => {
  const outcome = await Item.deleteOne({ _id: recordId });
  return outcome;
};

export const massDropItems = async (idList) => {
  const outcome = await Item.deleteMany({ _id: { $in: idList } });
  return outcome;
};