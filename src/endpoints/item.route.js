import express from 'express';
import { 
  fetchItems, 
  fetchItemById, 
  createItem, 
  editItem, 
  massEditItems, 
  removeItemById, 
  massRemoveItems, 
  handleImageUpload 
} from '../apis/item.api.js';
import fileReceiver from '../helpers/fileReceiver.js';
import authorizeRoles from '../security/gatekeeper.js';
import authenticateToken from '../security/tokenShield.js';

const router = express.Router();

// Upload endpoint
router.route('/upload').post(fileReceiver.array('image'), handleImageUpload);

// Bulk actions
router.route('/mass-action')
  .patch(massEditItems)
  .delete(massRemoveItems);

// Core Item routes
router.route('/')
  .get(fetchItems)
  // Protected route: Only sys-admin can create items
  .post(authenticateToken, authorizeRoles('sys-admin'), createItem); 

router.route('/:id')
  .get(fetchItemById)
  .patch(editItem)
  .delete(removeItemById);

export default router;