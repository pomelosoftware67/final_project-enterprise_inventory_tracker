import { registerAccount, locateAccountByEmail } from '../operations/account.ops.js';
import { issueAccessToken } from '../helpers/keyGenerator.js';

export const registerNewAccount = async (request, response) => {
  try {
    const newlyCreated = await registerAccount(request.body);
    response.status(200).json({
      outcome: 'success',
      message: 'Account registered successfully',
      payload: newlyCreated
    });
  } catch (err) {
    response.status(400).json({ outcome: 'rejected', issue: err.message });
  }
};

export const authenticateAccount = async (request, response) => {
  try {
    const { emailAddress, secretKey } = request.body;
    
    if (!emailAddress || !secretKey) {
      return response.status(401).json({ outcome: 'rejected', issue: 'Credentials are required' });
    }
    
    const accountRecord = await locateAccountByEmail(emailAddress);
    
    if (!accountRecord) {
      return response.status(401).json({ outcome: 'rejected', issue: 'Account not located' });
    }
    
    const isValid = accountRecord.validateSecretKey(secretKey, accountRecord.secretKey);
    
    if (!isValid) {
      return response.status(400).json({ outcome: 'rejected', issue: 'Invalid email or secret key' });
    }
    
    const accessToken = issueAccessToken(accountRecord);

    response.status(200).json({
      outcome: 'success',
      message: 'Authentication successful',
      token: accessToken,
      profile: accountRecord
    });
  } catch (err) {
    response.status(400).json({ outcome: 'rejected', issue: err.message });
  }
};

export const fetchMyProfile = async (request, response) => {
  try {
    const profileData = await locateAccountByEmail(request.account?.email);
    response.status(200).json({ outcome: 'success', payload: profileData });
  } catch (err) {
    response.status(400).json({ outcome: 'rejected', issue: 'Profile fetch failed' });
  }
};