import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import {config} from './config.js';
import {query,pool} from './db.js';
import auth from './routes/auth.js';
import resources from './routes/resources.js';
import dashboard from './routes/dashboard.js';
import {notFound,errorHandler} from './middleware/errors.js';
const app=express();
app.disable('x-powered-by');
app.use(helmet());
const allowedOrigins=config.clientOrigin==='*'?'*':config.clientOrigin.split(',').map(x=>x.trim());
app.use(cors({origin:allowedOrigins}));
app.use(express.json({limit:'1mb'}));
app.use('/api/auth/login',rateLimit({windowMs:900000,limit:10,standardHeaders:true,legacyHeaders:false}));
// Liveness check: respond immediately so Render can detect that Node is running.
app.get('/api/health',(req,res)=>{
  res.status(200).json({status:'ok',service:'medicore-api'});
});
// Readiness check: verifies PostgreSQL separately without blocking the liveness check.
app.get('/api/ready',async(req,res)=>{
  try{await query('SELECT 1');res.status(200).json({status:'ready',database:'connected'});}
  catch(e){console.error('Database readiness check failed:',e.message);res.status(503).json({status:'not_ready',database:'unavailable'});}
});
app.use('/api/auth',auth);
app.use('/api/dashboard',dashboard);
app.use('/api',resources);
app.use(notFound);
app.use(errorHandler);
const server=app.listen(config.port,'0.0.0.0',()=>console.log('MEDICORE API listening on '+config.port));
const shutdown=async()=>{server.close();await pool.end();process.exit(0);};
process.on('SIGTERM',shutdown);
process.on('SIGINT',shutdown);
