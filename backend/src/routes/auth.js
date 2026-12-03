import {Router} from 'express';
import {z} from 'zod';
import {query} from '../db.js';
import {signToken,signRoleSelectionToken,verifyRoleSelectionToken} from '../security.js';
import {authenticate} from '../middleware/auth.js';
const router=Router();
const roles=['Administrator','Doctor','Nurse','Receptionist','Pharmacist','Laboratory Technician'];
const loginSchema=z.object({password:z.string().min(1).max(128)});
const roleSchema=z.object({selectionToken:z.string().min(1),role:z.enum(roles)});
// Public fictional demo only: anyone can choose a role without a password.
router.post('/demo-session',async(req,res,next)=>{
 try{
  const input=z.object({role:z.enum(roles)}).parse(req.body);
  const {rows}=await query("INSERT INTO users(email,full_name,password_hash,role,active) VALUES('demo@medicore.demo','MEDICORE Demo User',crypt('hola',gen_salt('bf')),$1,true) ON CONFLICT(email) DO UPDATE SET active=true RETURNING id,email,full_name",[input.role]);
  const u=rows[0];
  const token=signToken({...u,role:input.role});
  res.json({token,user:{id:u.id,email:u.email,name:u.full_name,role:input.role}});
 }catch(e){next(e);}
});
router.post('/login',async(req,res,next)=>{
 try{
  const input=loginSchema.parse(req.body);
  const {rows}=await query("SELECT id,email,full_name,active,(password_hash = crypt($1,password_hash)) AS password_matches FROM users WHERE lower(email)='demo@medicore.demo'",[input.password]);
  const u=rows[0];
  if(!u||!u.active||!u.password_matches)return res.status(401).json({error:'Contraseña incorrecta'});
  res.json({selectionToken:signRoleSelectionToken(u)});
 }catch(e){next(e);}
});
router.post('/select-role',async(req,res,next)=>{
 try{
  const input=roleSchema.parse(req.body);
  let selection;
  try{selection=verifyRoleSelectionToken(input.selectionToken);}catch{return res.status(401).json({error:'La sesión de selección ha caducado. Vuelve a introducir la contraseña.'});}
  const {rows}=await query('SELECT id,email,full_name,active FROM users WHERE id=$1 AND email=$2',[selection.sub,selection.email]);
  const u=rows[0];
  if(!u||!u.active)return res.status(401).json({error:'Cuenta de demostración no disponible'});
  const sessionUser={...u,role:input.role};
  const token=signToken(sessionUser);
  await query('INSERT INTO audit_logs(user_id,action,entity_type) VALUES($1,$2,$3)',[u.id,'LOGIN_'+input.role.toUpperCase(),'session']);
  res.json({token,user:{id:u.id,email:u.email,name:u.full_name,role:input.role}});
 }catch(e){next(e);}
});
router.get('/me',authenticate,async(req,res,next)=>{
 try{const {rows}=await query('SELECT id,email,full_name FROM users WHERE id=$1 AND active=true',[req.user.sub]);if(!rows[0])return res.status(401).json({error:'Account unavailable'});const u=rows[0];res.json({user:{id:u.id,email:u.email,name:u.full_name,role:req.user.role}});}catch(e){next(e);}
});
export default router;
