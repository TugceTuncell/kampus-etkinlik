
import jwt from "jsonwebtoken";

export function auth(req, res, next) {
  const authorization = req.headers.authorization;

  
  if (!authorization || !authorization.startsWith("Bearer ")) {
    return res.status(401).json({
      error: { message: "Authentication required" },
    });
  }

  
  const token = authorization.slice(7).trim();

  if (!token) {
    return res.status(401).json({
      error: { message: "Invalid or expired token" },
    });
  }

  try {
    
    const payload = jwt.verify(token, process.env.JWT_SECRET);

    if (!payload.sub) {
      return res.status(401).json({
        error: { message: "Invalid or expired token" },
      });
    }

    
    req.user = { id: payload.sub };

    return next();
  } catch (err) {
    return res.status(401).json({
      error: { message: "Invalid or expired token" },
    });
  }
}
