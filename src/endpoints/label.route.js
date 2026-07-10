import express from 'express';
import { 
  createLabel, 
  fetchLabels, 
  fetchLabelById, 
  removeLabelById, 
  editLabelById 
} from '../apis/label.api.js';

const router = express.Router();

router.route('/')
  .post(createLabel)
  .get(fetchLabels);

router.route('/:id')
  .get(fetchLabelById)
  .delete(removeLabelById)
  .patch(editLabelById);

export default router;