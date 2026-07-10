import express from 'express';
import { 
  registerNewAccount, 
  authenticateAccount, 
  fetchMyProfile 
} from '../apis/account.api.js';
import authenticateToken from '../security/tokenShield.js';

const router = express.Router();

router.route('/register')
  .post(registerNewAccount);

router.route('/auth')
  .post(authenticateAccount);

router.route('/profile')
  .get(authenticateToken, fetchMyProfile);

export default router;