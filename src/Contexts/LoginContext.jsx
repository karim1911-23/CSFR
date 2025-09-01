import { createContext, useState } from "react";
import { useNavigate } from "react-router-dom";

const LoginProvider=createContext();

export default function LoginContext({children}){
      const [show, setShow] = useState(true);
      const [validInput, setvalidInput] = useState(false);
      const [form, setForm] = useState({ email: "", password: "" });
      const navigate = useNavigate();
      const [afficher, setAfficher] = useState(true);
    
    return(
        <LoginProvider.Provider value={{
            show,setShow,validInput,setAfficher,setvalidInput,form,setForm,navigate,
        }} >
        {children}

        </LoginProvider.Provider>
    )
}