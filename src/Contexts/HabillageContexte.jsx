import { createContext, useContext, useState } from "react";
import { fa } from "zod/v4/locales";

const HabillageProvider = createContext();

export const HabillageContexte = ({ children }) => {
  const [habillage, setHabillage] = useState(false);
  const [habillgeid, setHabillageId] = useState();
  const [clicked, setClicked] = useState(0);
  return (
    <HabillageProvider.Provider
      value={{
        habillage,
        setHabillage,
        habillgeid,
        setHabillageId,
        clicked,
        setClicked,
      }}
    >
      {children}
    </HabillageProvider.Provider>
  );
};
export const useHabillage = () => {
  return useContext(HabillageProvider);
};
