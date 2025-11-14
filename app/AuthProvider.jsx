"use client"
import React, { useState } from 'react'
import { UserContext } from './_context/UserContext';

function AuthProvider({children}) {
    const [userData, setUserData]=useState();

    return (
        <div>
            <UserContext.Provider value={{userData,setUserData}}>
                {children}
            </UserContext.Provider>
        </div>
    )
}

export default AuthProvider