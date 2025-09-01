import { createContext, useContext, useState } from "react";

const DashboardProvider = createContext();

export default function DashboardContext({ children }) {
  const [valueT, setValueT] = useState(0);
  const [tabs, settabs] = useState(false);

  return (
    <DashboardProvider.Provider value={{ valueT, setValueT, tabs, settabs }}>
      {children}
    </DashboardProvider.Provider>
  );
}

export function useDashboard() {
  return useContext(DashboardProvider);
}
