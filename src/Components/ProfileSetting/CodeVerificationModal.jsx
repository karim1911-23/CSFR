import React, { useEffect, useState } from "react";
import { FaCode, FaTimes } from "react-icons/fa";
import { LoginService } from "../../Services/LoginService";
import { useNavigate } from "react-router-dom";
import { CircularProgress } from "@mui/material";
import { SuperviseurService } from "../../Services/SuperviseurService";

export default function CodeVerificationModal({
  form,
  pwd,
  confirmPwd,
  email,
  setopenModalCode,
}) {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [res, setRes] = useState({});
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    async function getS() {
      setRes(await SuperviseurService.getById(1));
    }
    getS();
  }, []);

  useEffect(() => {
    async function sendCode() {
      try {
        await LoginService.sendCode(email);
      } catch (error) {
        setError("Erreur lors de l'envoi du code");
        console.error("Erreur lors de l'envoi du code:", error);
      }
    }
    sendCode();
    startTimer();
  }, []);

  useEffect(() => {
    let interval;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else {
      setCanResend(true);
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const startTimer = () => {
    setTimer(30);
    setCanResend(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (!code) {
        setError("Veuillez saisir le code de vérification");
        setLoading(false);
        return;
      }

      const resV = await LoginService.verifyCode(email, code);
      if (resV === "Le code a expiré.") {
        setError("Le code a expiré. Veuillez en demander un nouveau.");
        setLoading(false);
        return;
      }

      const name = `${form.nom} ${form.prenom}`;
      const loginPayload = { name, email };

      if (pwd && pwd === confirmPwd) {
        loginPayload.password = pwd;
      }

      await SuperviseurService.update({
        id: 1,
        nom: form.nom,
        prenom: form.prenom,
        telephone: res.telephone,
      });

      await LoginService.update(1, loginPayload);

      console.log("Login mis à jour avec succès");
      console.log("Superviseur mis à jour avec succès");

      setopenModalCode(false);
      navigate("/login");
    } catch (error) {
      setError("Erreur lors de la vérification du code");
      console.error("Erreur lors de la vérification du code:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    try {
      setError("");
      await LoginService.sendCode(email);
      startTimer();
    } catch (error) {
      setError("Erreur lors du renvoi du code");
      console.error("Erreur lors du renvoi du code:", error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="relative">
        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-2xl shadow-xl w-[350px] text-center"
        >
          {/* Bouton cancel (croix) avec positionnement correct */}
          <button
            type="button"
            onClick={() => setopenModalCode(false)}
            className="absolute top-5 right-4 text-white  transition text-xl rounded-full w-10 h-10 bg-gray-900 flex items-center justify-center"
            aria-label="Fermer"
          >
            <FaTimes />
          </button>

          <h2 className="text-lg font-medium mb-4">Confirmation</h2>
          <hr className="mb-4" />
          <div className="text-left text-gray-600 text-sm mb-1">
            Code envoyé par email
          </div>

          <div className="flex items-center border rounded-md px-4 py-3 mb-4">
            <FaCode className="text-gray-500 mr-2" />
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Saisir le code"
              className="w-full outline-none text-lg font-semibold tracking-widest placeholder-gray-400"
              maxLength="6"
            />
          </div>

          {error && <div className="text-red-500 text-sm mb-4">{error}</div>}

          <button
            type="submit"
            className="bg-[#51abac] hover:bg-[#0d6d6f] text-white font-semibold py-2 rounded-md w-full shadow-md transition duration-200 disabled:opacity-50"
            disabled={loading || timer === 0} // <-- Désactive si loading ou timer = 0
          >
            {loading ? (
              <CircularProgress size={24} color="inherit" />
            ) : (
              "Valider"
            )}
          </button>

          <div className="mt-4 text-sm text-gray-600">
            {canResend ? (
              <button
                type="button"
                onClick={handleResend}
                className="text-[#51abac] hover:underline focus:outline-none"
              >
                Renvoyer le code
              </button>
            ) : (
              <span>Renvoyer possible dans {timer}s</span>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
