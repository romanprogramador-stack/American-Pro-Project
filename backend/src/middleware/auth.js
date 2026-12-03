import {verifyToken} from '../security.js';
export function authenticate(req,res,next){
 const h=req.headers.authorization||'',token=h.startsWith('Bearer ')?h.slice(7):null;
 if(!token)return res.status(401).json({error:'Authentication required'});
 try{req.user=verifyToken(token);next();}catch{return res.status(401).json({error:'Invalid or expired session'});}
}
export const allowRoles=(...roles)=>(req,res,next)=>req.user&&roles.includes(req.user.role)?next():res.status(403).json({error:'Insufficient permissions'});
