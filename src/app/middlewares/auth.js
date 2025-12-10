import jwt from 'jsonwebtoken';
import authConfig from '../../config/auth.js';

const authMiddleware = (request, response, next) => {
  const authToken = request.headers.authorization;
  if (!authToken) {
    return response.status(401).json({ error: 'Token não fornecido' });
  }

  const token = authToken.split(' ')[1];

  try {
    const decoded = jwt.verify(token, authConfig.secret);

    // Criando um objeto user no request
    request.user = {
      id: decoded.id,
      name: decoded.name,
      admin: decoded.admin,
    };

    return next();
  } catch (error) {
    return response.status(401).json({ error: 'Token inválido' });
  }
};

export default authMiddleware;
