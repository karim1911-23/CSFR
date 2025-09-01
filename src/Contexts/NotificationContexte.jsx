import { createContext, useContext, useState } from "react";

const NotificationPrvider = createContext();
export const NotificationContext = ({ children }) => {
    const [show,setShow]=useState(false);
    const [notificationId, setNotificationId] = useState();
    const [superviseurId, setsuperviseurId] = useState();
    const [dataS, setdataS] = useState(0);
    const [mois, setMoisS] = useState("");
    const [matricule, setMatriculeS] = useState("");
    const [superv, setsupervS] = useState("");

  return (
    <NotificationPrvider.Provider value={{
        show,
        setShow,
        notificationId,
        setNotificationId,
        superviseurId,
        setsuperviseurId,
        dataS,
        setdataS,
        setMoisS,
        mois,
        matricule,
        superv,
        setMatriculeS,
        setsupervS
    }}>
      {children}
    </NotificationPrvider.Provider>
  );
};
export const useNotification = () => {
  return useContext(NotificationPrvider);
};
