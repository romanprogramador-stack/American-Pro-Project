import {Router} from 'express';
import {z} from 'zod';
import {query} from '../db.js';
import {resources} from '../resources.js';
import {authenticate} from '../middleware/auth.js';
const router=Router();router.use(authenticate);
const uuid=z.string().uuid();
router.get('/:resource',async(req,res,next)=>{
 try{
  const c=resources[req.params.resource];if(!c)return res.status(404).json({error:'Unknown resource'});
  if(!c.roles.includes(req.user.role))return res.status(403).json({error:'Insufficient permissions'});
  const limit=Math.min(Math.max(Number(req.query.limit)||50,1),100),offset=Math.max(Number(req.query.offset)||0,0),term=String(req.query.search||'').trim();
  let sql='SELECT * FROM '+c.table,params=[];
  if(term&&c.search.length){params.push('%'+term+'%');sql+=' WHERE ('+c.search.map(f=>'CAST('+f+' AS TEXT) ILIKE $1').join(' OR ')+')';}
  params.push(limit,offset);sql+=' ORDER BY created_at DESC LIMIT $'+(params.length-1)+' OFFSET $'+params.length;
  const r=await query(sql,params);res.json({data:r.rows,pagination:{limit,offset}});
 }catch(e){next(e);}
});
router.post('/:resource',async(req,res,next)=>{
 try{
  const c=resources[req.params.resource];if(!c)return res.status(404).json({error:'Unknown resource'});
  if(!c.roles.includes(req.user.role))return res.status(403).json({error:'Insufficient permissions'});
  const keys=Object.keys(req.body||{}).filter(k=>c.fields.includes(k));
  if(!keys.length)return res.status(400).json({error:'No valid fields supplied'});
  const vals=keys.map(k=>req.body[k]??null),cols=keys.join(', '),marks=keys.map((_,i)=>'$'+(i+1)).join(', ');
  const r=await query('INSERT INTO '+c.table+' ('+cols+') VALUES ('+marks+') RETURNING *',vals);
  await query('INSERT INTO audit_logs(user_id,action,entity_type,entity_id) VALUES($1,$2,$3,$4)',[req.user.sub,'CREATE',req.params.resource,r.rows[0].id]);
  res.status(201).json({data:r.rows[0]});
 }catch(e){next(e);}
});
router.patch('/:resource/:id',async(req,res,next)=>{
 try{
  const c=resources[req.params.resource];if(!c)return res.status(404).json({error:'Unknown resource'});
  if(!c.roles.includes(req.user.role))return res.status(403).json({error:'Insufficient permissions'});
  uuid.parse(req.params.id);const keys=Object.keys(req.body||{}).filter(k=>c.fields.includes(k));
  if(!keys.length)return res.status(400).json({error:'No valid fields supplied'});
  const vals=keys.map(k=>req.body[k]??null);const sets=keys.map((k,i)=>k+'=$'+(i+1)).join(', ');vals.push(req.params.id);
  const r=await query('UPDATE '+c.table+' SET '+sets+',updated_at=now() WHERE id=$'+vals.length+' RETURNING *',vals);
  if(!r.rowCount)return res.status(404).json({error:'Record not found'});
  await query('INSERT INTO audit_logs(user_id,action,entity_type,entity_id) VALUES($1,$2,$3,$4)',[req.user.sub,'UPDATE',req.params.resource,req.params.id]);
  res.json({data:r.rows[0]});
 }catch(e){next(e);}
});
router.delete('/:resource/:id',async(req,res,next)=>{
 try{
  const c=resources[req.params.resource];if(!c)return res.status(404).json({error:'Unknown resource'});
  if(req.user.role!=='Administrator')return res.status(403).json({error:'Administrator role required'});
  uuid.parse(req.params.id);const r=await query('DELETE FROM '+c.table+' WHERE id=$1 RETURNING id',[req.params.id]);
  if(!r.rowCount)return res.status(404).json({error:'Record not found'});
  await query('INSERT INTO audit_logs(user_id,action,entity_type,entity_id) VALUES($1,$2,$3,$4)',[req.user.sub,'DELETE',req.params.resource,req.params.id]);
  res.json({success:true});
 }catch(e){next(e);}
});
export default router;
