"use client";

import { createContext, useContext, useState } from "react";

const QazaContext = createContext();

export function QazaProvider({ children }) {
  const [qaza, setQaza] = useState([]);

  const addQaza = (prayer) => {
    setQaza((prev) => [...prev, prayer]);
  };

  const removeQaza = (index) => {
    setQaza((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <QazaContext.Provider value={{ qaza, addQaza, removeQaza }}>
      {children}
    </QazaContext.Provider>
  );
}

export const useQaza = () => useContext(QazaContext);