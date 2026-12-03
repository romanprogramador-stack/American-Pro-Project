import jwt from 'jsonwebtoken';
import {config} from './config.js';
export const signToken=user=>jwt.sign({sub:user.id,role:user.role,email:user.email},config.jwtSecret,{expiresIn:config.jwtExpiresIn,issuer:'medicore-api',audience:'medicore-web'});
export const verifyToken=token=>jwt.verify(token,config.jwtSecret,{issuer:'medicore-api',audience:'medicore-web'});
