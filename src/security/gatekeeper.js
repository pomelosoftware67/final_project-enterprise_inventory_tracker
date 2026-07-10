const authorizeRoles = (...permittedRoles) => {
  return (request, response, next) => {
    const currentAccessLevel = request.account.accessLevel;
    
    if (!permittedRoles.includes(currentAccessLevel)) {
      return response.status(403).json({
        status: 'denied',
        error: 'You lack the necessary permissions to perform this action',
      });
    }

    next();
  };
};

export default authorizeRoles;