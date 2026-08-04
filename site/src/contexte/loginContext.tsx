import axios from "axios";
import { createContext, useState } from 'react';

export type LoginContextType = {
    isLoggedIn: boolean;
    isAdmin:boolean;
    token: string;
    nomUser:string;
    login: (nom: string, pass:string) => Promise<boolean>
    logout: () => void;
};
export const LoginContext = createContext<LoginContextType>({
    isLoggedIn: false,
    isAdmin:false,
    token: '',
    nomUser:'',
    login: () => new Promise<boolean>(() => false),
    logout: () => {},
});

export default function LoginProvider(props:any){
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isAdmin, setIsAdmin] = useState(false);
    const [token, setToken] = useState('');
    const [nomUser, setNomUser] = useState('');
    async function login(nom: string, pass:string){
        return axios
            .post ('http://127.0.0.1:3000/api/generatetoken', {
                "userLogin":{
                nom,
                pass  
                }
            })
            .then((response)=>{
                const { token } = response.data;
                if (token.token) {
                    if(token.user.admin){
                        setIsAdmin(true);
                    }
                    else{
                        setIsAdmin(false);
                    }
                    setIsLoggedIn(true);
                    setNomUser(token.user.nom);
                    setToken(token.token);
                    return true;
                } else{
                    setIsAdmin(false)
                    setIsLoggedIn(false);
                    setToken('');
                    setNomUser('');
                    return false;
                }
            });
    }
    function logout(){
        setToken('');
        setNomUser('');
        setIsLoggedIn(false);
        setIsAdmin(false)
    }
    const values = {isLoggedIn, token, login, logout,isAdmin,nomUser};
    return(
        <LoginContext.Provider value={values}>
            {props.children}
        </LoginContext.Provider>
    )
}