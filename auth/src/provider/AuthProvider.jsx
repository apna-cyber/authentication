import { createContext, useState } from "react";
import {jwtDecode} from 'jwt-decode';
import {useCookies} from 'react-cookie';


export const AuthContext = createContext();

export default function AuthProvider({children}) {

    const [user , setUser] = useState(null);
    const [token , setToken] = useState(null);
    const [cookie , setCookie , removeCookie] = useCookies(['jwt']);



    const login=(tokenStr)=>{
        if(tokenStr){
            setToken(tokenStr)
            /*const decodeToken = jwtDecode(tokenStr);
            console.log(decodeToken)*/
            const {exp} = jwtDecode(tokenStr);

            if(exp) {
                setCookie('jwt',tokenStr,{
                path: '/',
                maxAge: exp,
                sameSite: true,
                });
            }
            return;
        }
        logout();
    };

    const logout=()=>{
        setUser(null);
        setToken(null);
        removeCookie('jwt',{path:'/'});
    }


    return(
        <AuthContext.Provider
            value={{
                user,
                token,
                login,
                logout,
            }}
        >
            {children}
            

        </AuthContext.Provider>
    )
}