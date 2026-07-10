import express from 'express';
import { 
  createOutlet, 
  fetchOutlets, 
  fetchOutletById, 
  removeOutletById, 
  editOutletById 
} from '../apis/outlet.api.js';

const router = express.Router();

router.route('/')
  .post(createOutlet)
  .get(fetchOutlets);

router.route('/:id')
  .get(fetchOutletById)
  .delete(removeOutletById)
  .patch(editOutletById);

export default router;