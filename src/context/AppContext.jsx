"use client" ;

//creates a global user state using React Context so you can access the logged-in Clerk user anywhere in your Next.js app.

import { useUser } from "@clerk/nextjs";
import { createContext, useContext } from "react";

export const AppContext = createContext() ; 

export const useAppContext = () => {
    return useContext(AppContext) ;
}

export const AppContextProvider = ({children}) => {
    const {user} = useUser() ; 
// Clerk gives user info like: Name , email , profile image and If not logged in → user will be null
    const value ={ 
        user
    }

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}