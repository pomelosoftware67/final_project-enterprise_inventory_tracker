import {
  retrieveItems,
  locateItemById,
  insertItem,
  modifyItem,
  massModifyItems,
  dropItemById,
  massDropItems
} from '../operations/item.ops.js';

export const fetchItems = async (request, response) => {
  try {
    // Isolate filters from pagination/sorting
    let searchFilters = { ...request.query };
    const ignoredParams = ['sort', 'page', 'limit', 'fields'];
    ignoredParams.forEach(param => delete searchFilters[param]);

    // Parse advanced operators (gt, lt, gte, lte, eq)
    let filterString = JSON.stringify(searchFilters);
    filterString = filterString.replace(/\b(gt|lt|gte|lte|eq)\b/g, match => `$${match}`);
    searchFilters = JSON.parse(filterString);

    const displayQueries = {};
    
    if (request.query.sort) {
      displayQueries.sortBy = request.query.sort.split(',').join(' ');
    }
    
    if (request.query.fields) {
      displayQueries.fields = request.query.fields.split(',').join(' ');
    }
    
    if (request.query.page || request.query.limit) {
      const page = parseInt(request.query.page) || 1;
      const limit = parseInt(request.query.limit) || 10;
      displayQueries.skip = (page - 1) * limit;
      displayQueries.limit = limit;
    }

    const { aggregateCount, totalPages, fetchedItems } = await retrieveItems(searchFilters, displayQueries);
    
    response.status(200).json({
      outcome: 'success',
      message: 'Items retrieved',
      metadata: { totalItems: aggregateCount, totalPages },
      payload: fetchedItems
    });
  } catch (err) {
    response.status(400).json({
      outcome: 'rejected',
      issue: "Unable to retrieve catalog data",
      details: err.message
    });
  }
};

export const fetchItemById = async (request, response) => {
  try {
    const itemData = await locateItemById(request.params.id);
    if (!itemData) return response.status(404).json({ outcome: 'rejected', issue: 'Item not found' });
    
    response.status(200).json({ outcome: 'success', payload: itemData });
  } catch (err) {
    response.status(400).json({ outcome: 'rejected', issue: "Fetch error", details: err.message });
  }
};

export const createItem = async (request, response) => {
  try {
    const recordedItem = await insertItem(request.body);
    response.status(200).json({
      outcome: 'success',
      message: 'Item registered in catalog',
      payload: recordedItem
    });
  } catch (err) {
    response.status(400).json({ outcome: 'rejected', issue: "Failed to register item", details: err.message });
  }
};

export const editItem = async (request, response) => {
  try {
    const updateRes = await modifyItem(request.params.id, request.body);
    response.status(200).json({ outcome: 'success', message: 'Item details modified', payload: updateRes });
  } catch (err) {
    response.status(400).json({ outcome: 'rejected', issue: "Modification error", details: err.message });
  }
};

export const massEditItems = async (request, response) => {
  try {
    const updateRes = await massModifyItems(request.body);
    response.status(200).json({ outcome: 'success', message: 'Bulk modification completed', payload: updateRes });
  } catch (err) {
    response.status(400).json({ outcome: 'rejected', issue: "Bulk modification error", details: err.message });
  }
};

export const removeItemById = async (request, response) => {
  try {
    const removal = await dropItemById(request.params.id);
    if (!removal.deletedCount) {
      return response.status(400).json({ outcome: 'rejected', issue: 'Item deletion failed or not found' });
    }
    response.status(200).json({ outcome: 'success', message: 'Item purged', payload: removal });
  } catch (err) {
    response.status(400).json({ outcome: 'rejected', issue: "Purge error", details: err.message });
  }
};

export const massRemoveItems = async (request, response) => {
  try {
    const removal = await massDropItems(request.body.ids);
    if (!removal.deletedCount) {
      return response.status(400).json({ outcome: 'rejected', issue: 'Bulk deletion failed' });
    }
    response.status(200).json({ outcome: 'success', message: 'Bulk purge completed', payload: removal });
  } catch (err) {
    response.status(400).json({ outcome: 'rejected', issue: "Bulk purge error", details: err.message });
  }
};

export const handleImageUpload = async (request, response) => {
  try {
    response.status(200).json({ outcome: 'success', files: request.files });
  } catch (err) {
    response.status(400).json({ outcome: 'rejected', issue: 'File processing error' });
  }
};