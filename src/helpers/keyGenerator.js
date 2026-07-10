import jwt from 'jsonwebtoken';

export const issueAccessToken = (accountDetails) => {
  const tokenPayload = {
    email: accountDetails.emailAddress,
    accessLevel: accountDetails.accessLevel
  };
  
  const token = jwt.sign(tokenPayload, process.env.TOKEN, {
    expiresIn: '20h'
  });
  
  return token;
};