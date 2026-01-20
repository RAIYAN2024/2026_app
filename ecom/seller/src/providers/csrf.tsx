"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

interface CSRFContextType {
  csrfFetched: boolean;
}

const CSRFContext = createContext<CSRFContextType>({ csrfFetched: false });

export const useCSRF = () => useContext(CSRFContext);

export const CSRFProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [csrfFetched, setCsrfFetched] = useState(false);

  useEffect(() => {
    const fetchCSRF = async () => {
      try {
        await fetch("http://localhost:3500/api/getCsrf", {
          credentials: "include", // ensures httpOnly cookie is sent
        });
        setCsrfFetched(true);
      } catch (err) {
        console.error("Failed to fetch CSRF token:", err);
      }
    };

    fetchCSRF();
  }, []);

  return (
    <CSRFContext.Provider value={{ csrfFetched }}>
      {children}
    </CSRFContext.Provider>
  );
};
