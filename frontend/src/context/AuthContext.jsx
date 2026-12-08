import React,{createContext,useContext,useState,useCallback} from 'react';
const AuthContext=createContext(null);
export function AuthProvider({children}){
 const [session,setSession]=useState(()=>{try{return JSON.parse(sessionStorage.getItem('medislot-auth'))||{};}catch{return {};}});
 const login=useCallback((user,token)=>{const next={user,token,role:user.role};sessionStorage.setItem('medislot-auth',JSON.stringify(next));setSession(next);},[]);
 const logout=useCallback(()=>{sessionStorage.removeItem('medislot-auth');setSession({});},[]);
 return <AuthContext.Provider value={{user:session.user||null,token:session.token||null,role:session.role||null,login,logout}}>{children}</AuthContext.Provider>;
}
export const useAuth=()=>useContext(AuthContext);