import {useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {Alert,Box,Button,Card,CardContent,Stack,Typography} from '@mui/material';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import {useAuth} from '../context/AuthContext.jsx';
const roles=[['Administrator','Administrador'],['Doctor','Médico'],['Nurse','Enfermería'],['Receptionist','Recepción'],['Pharmacist','Farmacia'],['Laboratory Technician','Laboratorio']];
export default function Login(){
 const [error,setError]=useState('');const [busy,setBusy]=useState(false);const {enterDemo}=useAuth();const nav=useNavigate();
 const enter=async role=>{setBusy(true);setError('');try{await enterDemo(role);nav('/');}catch(e){setError(e.response?.data?.error||'No se ha podido abrir la demostración. Espera a que Render termine el despliegue.');}finally{setBusy(false);}};
 return <Box sx={{minHeight:'100vh',display:'grid',placeItems:'center',p:2,background:'linear-gradient(135deg,#eaf3fb,#f7fafc)'}}>
 <Card sx={{width:'100%',maxWidth:460,borderRadius:3,boxShadow:'0 16px 48px rgba(20,50,80,.12)'}}><CardContent sx={{p:4}}><Stack spacing={2.2}>
 <LocalHospitalIcon color="primary" sx={{fontSize:44}}/><Typography variant="h5" fontWeight={800}>MEDICORE</Typography>
 <Typography color="text.secondary">Selecciona tu rol para entrar directamente a la demostración.</Typography>
 {error&&<Alert severity="error">{error}</Alert>}
 {roles.map(([value,label])=><Button key={value} variant="outlined" size="large" disabled={busy} onClick={()=>enter(value)} sx={{justifyContent:'flex-start',py:1.4}}>{label}</Button>)}
 {busy&&<Typography color="text.secondary" variant="body2">Preparando tu sesión…</Typography>}
 <Typography variant="caption" color="text.secondary">Acceso abierto de demostración con datos ficticios. No introduzcas información real de pacientes.</Typography>
 </Stack></CardContent></Card></Box>;
}
