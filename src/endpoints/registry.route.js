import express from 'express';
import { 
  createRegistryRecord, 
  fetchRegistryRecords, 
  fetchRegistryById, 
  removeRegistryById, 
  editRegistryById 
} from '../apis/registry.api.js';

const router = express.Router();

router.route('/')
  .post(createRegistryRecord)
  .get(fetchRegistryRecords);

router.route('/:id')
  .get(fetchRegistryById)
  .delete(removeRegistryById)
  .patch(editRegistryById);

export default router;