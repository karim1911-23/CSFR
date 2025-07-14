import React, { useState } from "react";
import { FaCode } from "react-icons/fa";

export default function CodeVerificationModal({ setopenModalCode }) {
  const [code, setCode] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // ➤ ici, appelle ton backend pour vérifier le code
    console.log("Code saisi :", code);
  };

  return (
    <div className="min-h-screen flex items-center justify-center ">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-xl w-[350px] text-center"
      >
        <h2 className="text-lg font-medium mb-4">Confirmation</h2>
        <hr className="mb-4" />
        <div className="text-left text-gray-600 text-sm mb-1">
          Code envoyé par email
        </div>
        <div className="flex items-center border rounded-md px-4 py-3 mb-6">
          <FaCode className="text-gray-500 mr-2" />
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Saisir le code"
            className="w-full outline-none text-lg font-semibold tracking-widest placeholder-gray-400"
          />
        </div>
        <button
          type="submit"
          onClick={() => setopenModalCode(false)}
          className="bg-[#51abac] hover:bg-[#0d6d6f] text-white font-semibold py-2 rounded-md w-full shadow-md transition duration-200"
        >
          Vérifier le code
        </button>
      </form>
    </div>
  );
}
