// MEDICORE funciona sin API ni base de datos en la nube.
// Todos los registros de demostración se guardan en el almacenamiento local del navegador.
const STORAGE_KEY='medicore_local_data_v1';
const seed={
 patients:[{id:'P-1001',first_name:'Alex',last_name:'Demo',email:'alex.demo@example.test',phone:'000000001',date_of_birth:'1990-04-12',insurance_provider:'DemoCare',status:'Active'}],
 doctors:[{id:'D-2001',first_name:'Taylor',last_name:'Sample',email:'taylor.sample@example.test',specialty:'General Medicine',phone:'000000002',active:true}],
 appointments:[{id:'A-3001',patient_id:'P-1001',doctor_id:'D-2001',starts_at:'2026-12-10 10:00',ends_at:'2026-12-10 10:30',status:'Scheduled',reason:'Demo consultation'}],
 clinical_records:[],medications:[{id:'M-4001',name:'Demo paracetamol',sku:'DEMO-001',description:'Fictional inventory item',stock_quantity:40,reorder_level:10,unit_price:2.5}],
 prescriptions:[],lab_tests:[],invoices:[],payments:[],users:[{id:'U-9001',email:'admin@example.test',full_name:'Demo Administrator',role:'Administrator',active:true}]
};
function readStore(){
 try{const saved=JSON.parse(localStorage.getItem(STORAGE_KEY)||'null');if(saved&&typeof saved==='object')return {...seed,...saved};}
 catch(error){console.warn('MEDICORE local data could not be read:',error);}
 localStorage.setItem(STORAGE_KEY,JSON.stringify(seed));return structuredClone(seed);
}
function writeStore(data){localStorage.setItem(STORAGE_KEY,JSON.stringify(data));}
function dashboard(data){
 const patients=data.patients||[],doctors=data.doctors||[],appointments=data.appointments||[],labs=data.lab_tests||[],payments=data.payments||[];
 const months=['Jan','Feb','Mar','Apr','May','Jun'];
 return {kpis:{patients:patients.length,activeDoctors:doctors.filter(x=>x.active!==false).length,pendingAppointments:appointments.filter(x=>['Scheduled','Pending'].includes(x.status)).length,monthlyRevenue:payments.reduce((sum,x)=>sum+Number(x.amount||0),0),pendingLabs:labs.filter(x=>x.status!=='Completed').length},patientTrend:months.map((month,i)=>({month,patients:i===5?patients.length:0}))};
}
const api={
 async get(path,options={}){
  const data=readStore(),key=path.replace(/^\//,'').split('/')[0];
  if(key==='dashboard')return {data:dashboard(data)};
  const search=String(options.params?.search||'').toLowerCase();
  const rows=(data[key]||[]).filter(row=>!search||Object.values(row).some(value=>String(value??'').toLowerCase().includes(search)));
  return {data:{data:rows}};
 },
 async post(path,payload={}){
  const data=readStore(),key=path.replace(/^\//,'').split('/')[0],rows=data[key]||[];
  const row={id:key.slice(0,2).toUpperCase()+'-'+Date.now(),...payload};
  data[key]=[row,...rows];writeStore(data);return {data:{data:row}};
 },
 async patch(path,payload={}){
  const [,key,id]=path.split('/'),data=readStore();
  data[key]=(data[key]||[]).map(row=>String(row.id)===id?{...row,...payload}:row);
  writeStore(data);return {data:{success:true}};
 },
 async delete(path){
  const [,key,id]=path.split('/'),data=readStore();
  data[key]=(data[key]||[]).filter(row=>String(row.id)!==id);writeStore(data);return {data:{success:true}};
 }
};
export default api;