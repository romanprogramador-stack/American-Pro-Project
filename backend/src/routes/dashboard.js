import {Router} from 'express';
import {query} from '../db.js';
import {authenticate,allowRoles} from '../middleware/auth.js';
const router=Router();router.use(authenticate,allowRoles('Administrator','Doctor','Nurse','Receptionist'));
router.get('/',async(req,res,next)=>{
 try{
  const [p,d,a,b,l]=await Promise.all([
   query('SELECT count(*)::int total FROM patients'),
   query('SELECT count(*)::int total FROM doctors WHERE active=true'),
   query("SELECT count(*)::int total FROM appointments WHERE status IN ('Scheduled','Confirmed') AND starts_at>=now()"),
   query("SELECT COALESCE(sum(amount),0)::numeric(12,2) total FROM invoices WHERE status='Paid' AND date_trunc('month',paid_at)=date_trunc('month',now())"),
   query("SELECT count(*)::int total FROM lab_tests WHERE status='Pending'")
  ]);
  const trend=await query("SELECT to_char(date_trunc('month',created_at),'Mon') month,count(*)::int patients FROM patients WHERE created_at>=date_trunc('month',now())-interval '5 months' GROUP BY date_trunc('month',created_at) ORDER BY date_trunc('month',created_at)");
  res.json({kpis:{patients:p.rows[0].total,activeDoctors:d.rows[0].total,pendingAppointments:a.rows[0].total,monthlyRevenue:Number(b.rows[0].total),pendingLabs:l.rows[0].total},patientTrend:trend.rows});
 }catch(e){next(e);}
});
export default router;
