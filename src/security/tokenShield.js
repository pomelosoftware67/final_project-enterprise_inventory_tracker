import jwt from 'jsonwebtoken';
import { promisify } from 'util';

const authenticateToken = async (request, response, next) => {
  try {
    const authHeader = request.headers?.authorization;
    const extractedToken = authHeader?.split(' ')?.[1];
    
    if (!extractedToken) {
      return response.status(401).json({
        status: 'denied',
        error: 'Authentication token is missing. Please log in.'
      });
    }
    
    const decodedPayload = await promisify(jwt.verify)(extractedToken, process.env.TOKEN);
    
    // Attach the decoded account info to the request object
    request.account = decodedPayload;
    next();
  } catch (err) {
    response.status(403).json({
      status: 'denied',
      error: 'The provided token is invalid or has expired'
    });
  }
};

export default authenticateToken;