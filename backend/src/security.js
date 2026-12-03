import jwt from 'jsonwebtoken';
import {config} from './config.js';
export const signToken=user=>jwt.sign({sub:user.id,role:user.role,email:user.email},config.jwtSecret,{expiresIn:config.jwtExpiresIn,issuer:'medicore-api',audience:'medicore-web'});
export const verifyToken=token=>jwt.verify(token,config.jwtSecret,{issuer:'medicore-api',audience:'medicore-web'});
export const signRoleSelectionToken=user=>jwt.sign({sub:user.id,email:user.email,purpose:'role-selection'},config.jwtSecret,{expiresIn:'5m',issuer:'medicore-api',audience:'medicore-web'});
export const verifyRoleSelectionToken=token=>{
 const payload=jwt.verify(token,config.jwtSecret,{issuer:'medicore-api',audience:'medicore-web'});
 if(payload.purpose!=='role-selection')throw new Error('Invalid role selection token');
 return payload;
};
