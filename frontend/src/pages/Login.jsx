import {useEffect,useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {Alert,Box,Button,Card,CardContent,Stack,Typography} from '@mui/material';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import {useAuth} from '../context/AuthContext.jsx';
import api from '../api/client.js';

const roles=[['Administrator','Administrador'],['Doctor','Médico'],['Nurse','Enfermería'],['Receptionist','Recepción'],['Pharmacist','Farmacia'],['Laboratory Technician','Laboratorio']];

export default function Login(){
 const [error,setError]=useState('');
 const [busy,setBusy]=useState(false);
 const [apiReady,setApiReady]=useState(false);
 const {enterDemo}=useAuth();
 const nav=useNavigate();

 // Wake the free Render service while the user is choosing a role.
 useEffect(()=>{
  let active=true;
  api.get('/health',{timeout:60000})
   .then(()=>{if(active)setApiReady(true);})
   .catch(()=>{if(active)setApiReady(false);});
  return()=>{active=false;};
 },[]);

 const enter=async role=>{
  setBusy(true);
  setError('');
  try{
   // If the free server is sleeping, wake it before requesting a session.
   if(!apiReady) await api.get('/health',{timeout:60000});
   await enterDemo(role);
   nav('/');
  }catch(e){
   setError(e.response?.data?.error||'No se pudo conectar con el servidor. Comprueba que medicore-api esté activo en Render e inténtalo otra vez.');
  }finally{setBusy(false);}
 };

 return <Box sx={{minHeight:'100vh',display:'grid',placeItems:'center',p:2,background:'linear-gradient(135deg,#eaf3fb,#f7fafc)'}}>
  <Card sx={{width:'100%',maxWidth:460,borderRadius:3,boxShadow:'0 16px 48px rgba(20,50,80,.12)'}}>
   <CardContent sx={{p:4}}><Stack spacing={2.2}>
    <LocalHospitalIcon color="primary" sx={{fontSize:44}}/>
    <Typography variant="h5" fontWeight={800}>MEDICORE</Typography>
    <Typography color="text.secondary">Selecciona tu rol para entrar directamente a la demostración.</Typography>
    {error&&<Alert severity="error">{error}</Alert>}
    {roles.map(([value,label])=><Button key={value} variant="outlined" size="large" disabled={busy} onClick={()=>enter(value)} sx={{justifyContent:'flex-start',py:1.4}}>{label}</Button>)}
    {busy&&<Typography color="text.secondary" variant="body2">Conectando y abriendo MEDICORE…</Typography>}
    <Typography variant="caption" color="text.secondary">Demostración con datos ficticios. No introduzcas información real de pacientes.</Typography>
   </Stack></CardContent>
  </Card>
 </Box>;
}
