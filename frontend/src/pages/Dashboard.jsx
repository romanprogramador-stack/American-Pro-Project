import {useEffect,useState} from 'react';
import {Alert,Box,Card,CardContent,Grid,Stack,Typography} from '@mui/material';
import {Bar,BarChart,CartesianGrid,ResponsiveContainer,Tooltip,XAxis,YAxis} from 'recharts';
import PeopleAlt from '@mui/icons-material/PeopleAlt';
import EventAvailable from '@mui/icons-material/EventAvailable';
import MedicalServices from '@mui/icons-material/MedicalServices';
import AttachMoney from '@mui/icons-material/AttachMoney';
import api from '../api/client.js';

export default function Dashboard(){
 const [data,setData]=useState(null);
 useEffect(()=>{api.get('/dashboard').then(r=>setData(r.data));},[]);
 const k=data?.kpis;
 const cards=[['Total patients',k?.patients??0,PeopleAlt],['Active doctors',k?.activeDoctors??0,MedicalServices],['Upcoming appointments',k?.pendingAppointments??0,EventAvailable],['Demo payments',k?new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(k.monthlyRevenue):'$0.00',AttachMoney]];
 return <Stack spacing={3}>
  <Box><Typography variant="h4">Executive Dashboard</Typography><Typography color="text.secondary">Local demonstration · data saved in this browser</Typography></Box>
  <Alert severity="info">Modo local: no se conecta a servidores ni utiliza datos reales de pacientes.</Alert>
  <Grid container spacing={2}>{cards.map(([label,value,Icon])=><Grid item xs={12} sm={6} lg={3} key={label}><Card><CardContent><Stack direction="row" justifyContent="space-between"><Box><Typography color="text.secondary" variant="body2">{label}</Typography><Typography variant="h4" sx={{mt:1}}>{value}</Typography></Box><Icon color="primary" sx={{fontSize:34}}/></Stack></CardContent></Card></Grid>)}</Grid>
  <Grid container spacing={2}><Grid item xs={12} lg={8}><Card><CardContent><Typography variant="h6" mb={2}>Patient registrations</Typography><Box sx={{height:300}}><ResponsiveContainer width="100%" height="100%"><BarChart data={data?.patientTrend||[]}><CartesianGrid strokeDasharray="3 3"/><XAxis dataKey="month"/><YAxis allowDecimals={false}/><Tooltip/><Bar dataKey="patients" fill="#1976d2" radius={[6,6,0,0]}/></BarChart></ResponsiveContainer></Box></CardContent></Card></Grid><Grid item xs={12} lg={4}><Card><CardContent><Typography variant="h6">Operational alerts</Typography><Stack spacing={2} mt={2}><Alert severity="info">{k?.pendingLabs??0} laboratory tests pending</Alert><Alert severity="warning">Review low-stock demo medication items</Alert><Alert severity="success">Local browser storage active</Alert></Stack></CardContent></Card></Grid></Grid>
 </Stack>;
}