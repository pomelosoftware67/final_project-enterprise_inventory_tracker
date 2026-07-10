import express from 'express';
import { 
  createVendor, 
  fetchVendors, 
  fetchVendorById, 
  editVendor 
} from '../apis/vendor.api.js';

const router = express.Router();

router.route('/')
  .post(createVendor)
  .get(fetchVendors);

router.route('/:id')
  .get(fetchVendorById)
  .patch(editVendor);

export default router;