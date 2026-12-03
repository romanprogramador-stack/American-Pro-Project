import {createContext,useContext,useMemo} from 'react';
const C=createContext(null);
const localDemoUser={name:'Demo local',role:'Administrador'};
export function AuthProvider({children}){
 const value=useMemo(()=>({user:localDemoUser,logout:()=>{}}),[]);
 return <C.Provider value={value}>{children}</C.Provider>;
}
export const useAuth=()=>useContext(C);