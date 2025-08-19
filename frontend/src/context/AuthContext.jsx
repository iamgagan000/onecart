// src/context/AuthContext.jsx
import React, { createContext } from "react";

export const authDataContext = createContext(null);

export default function AuthContext({ children }) {
    let serverUrl =  "http://localhost:8000";
    let value={
        serverUrl
    }
    return (
        <authDataContext.Provider value={{ serverUrl }}>
            {children}
        </authDataContext.Provider>
    );
}
