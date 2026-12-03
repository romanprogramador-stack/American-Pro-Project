import {createContext,useContext,useMemo,useState} from 'react';import api from '../api/client.js';
const C=createContext(null);
export function AuthProvider({children}){
 const [user,setUser]=useState(()=>{try{return JSON.parse(localStorage.getItem('medicore_user')||'null');}catch{return null;}});
 const login=async(email,password)=>{const {data}=await api.post('/auth/login',{email,password});localStorage.setItem('medicore_token',data.token);localStorage.setItem('medicore_user',JSON.stringify(data.user));setUser(data.user);};
 const logout=()=>{localStorage.removeItem('medicore_token');localStorage.removeItem('medicore_user');setUser(null);};
 const value=useMemo(()=>({user,login,logout}),[user]);return <C.Provider value={value}>{children}</C.Provider>;
}
export const useAuth=()=>useContext(C);