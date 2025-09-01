import { createContext, useContext, useState } from "react";

const RegionProvider = createContext();
export default function RegionContexte({ children }) {
  // This context can be used to manage region-related state and actions
  const [openAddRegion, setOpenAddRegion] = useState(false);
  const [editRegion, setEditRegion] = useState(false);
  const [regionId, setRegionId] = useState(null);
  const [clicked, setclicked] = useState(0);


  return (
    <RegionProvider.Provider
      value={{
        openAddRegion,
        setOpenAddRegion,
        editRegion,
        setEditRegion,
        regionId,
        setRegionId,
        clicked,
        setclicked,
      }}
    >
      {children}
    </RegionProvider.Provider>
  );
}
export function useRegion() {
  return useContext(RegionProvider);
}
