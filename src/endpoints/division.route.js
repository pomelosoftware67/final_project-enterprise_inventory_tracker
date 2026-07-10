import express from 'express';
import { 
  createDivision, 
  fetchDivisions, 
  fetchDivisionById, 
  removeDivisionById, 
  editDivisionById 
} from '../apis/division.api.js';

const router = express.Router();

router.route('/')
  .post(createDivision)
  .get(fetchDivisions);

router.route('/:id')
  .get(fetchDivisionById)
  .delete(removeDivisionById)
  .patch(editDivisionById);

export default router;