import { createContext, useContext, useState } from "react";

const ClientProvider = createContext();
export default function ClientContexte({ children }) {
  const [openAdd, setOpenAdd] = useState(false);
  const [showClient, setshowClient] = useState(false);
  const [deleteClient, setdeleteClient] = useState(false);
  const [editClient, seteditClient] = useState(false);
  const [editClientId, seteditClientId] = useState();
  const [showClientId, setshowClientId] = useState();
  const [deleteClientId, setdeleteClientId] = useState();
  const [clickedClient, setclickedClient] = useState(0);
  const [searchClient, setsearchClient] = useState("");

  return (
    <ClientProvider.Provider
      value={{
        openAdd,
        setOpenAdd,
        showClient,
        setdeleteClient,
        setshowClient,
        seteditClient,
        editClient,
        deleteClient,
        showClientId,
        seteditClientId,
        setshowClientId,
        editClientId,
        deleteClientId,
        setdeleteClientId,
        clickedClient,
        setclickedClient,
        searchClient,
        setsearchClient,
      }}
    >
      {children}
    </ClientProvider.Provider>
  );
}

export function useClient() {
  return useContext(ClientProvider);
}
