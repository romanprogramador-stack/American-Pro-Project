import {Router} from 'express';
import bcrypt from 'bcrypt';
import {z} from 'zod';
import {query} from '../db.js';
import {signToken} from '../security.js';
import {authenticate} from '../middleware/auth.js';
const router=Router();
const schema=z.object({email:z.string().email(),password:z.string().min(8)});
router.post('/login',async(req,res,next)=>{
 try{
  const input=schema.parse(req.body);
  const {rows}=await query('SELECT id,email,full_name,role,password_hash,active FROM users WHERE lower(email)=lower($1)',[input.email]);
  const u=rows[0];
  if(!u||!u.active||!(await bcrypt.compare(input.password,u.password_hash)))return res.status(401).json({error:'Invalid email or password'});
  const token=signToken(u);
  await query('INSERT INTO audit_logs(user_id,action,entity_type) VALUES($1,$2,$3)',[u.id,'LOGIN','session']);
  res.json({token,user:{id:u.id,email:u.email,name:u.full_name,role:u.role}});
 }catch(e){next(e);}
});
router.get('/me',authenticate,async(req,res,next)=>{
 try{const {rows}=await query('SELECT id,email,full_name,role FROM users WHERE id=$1 AND active=true',[req.user.sub]);if(!rows[0])return res.status(401).json({error:'Account unavailable'});const u=rows[0];res.json({user:{id:u.id,email:u.email,name:u.full_name,role:u.role}});}catch(e){next(e);}
});
export default router;
