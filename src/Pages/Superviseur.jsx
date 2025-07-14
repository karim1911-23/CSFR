import GroupsIcon from "@mui/icons-material/Groups";
import AddIcon from "@mui/icons-material/Add";
import FormatListBulletedIcon from "@mui/icons-material/FormatListBulleted";
import { Box, Modal } from "@mui/material";
import NewSuperviseur from "../Components/Superviseur/NewSuperviseur";
import TableSuperviseur from "../Components/Superviseur/TableSuperviseur";
import { styleAddSuper } from "../utils/Styles";
import { useSuperviseur } from "../Contexts/SuperviseurContext";
import SuperviseurModal from "../Components/Superviseur/SuperviseurModal";
import { Link } from "react-router-dom";

export default function Superviseur() {
  const { openAdd, setOpenAdd } = useSuperviseur();
  const handleOpen = () => setOpenAdd(true);
  return (
    <div style={{ backgroundColor: "#f7f7f7", height: "580px", width: "100%" }}>
      <Modal
        style={{ backgroundColor: "transparent" }}
        open={openAdd}
        onclose={openAdd}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={styleAddSuper}>
          <NewSuperviseur />
        </Box>
      </Modal>
      <div>
        <SuperviseurModal />
      </div>
      <div
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <GroupsIcon
            style={{
              fontSize: "37px",
              marginLeft: "30px",
              marginRight: "20px",
              marginTop: "30px",
              color: "#740909",
            }}
          />
          <p style={{ fontSize: "28px", marginTop: "30px", fontWeight: 600 }}>
            Gestion des Seuperviseurs
          </p>
        </div>
        <div
          style={{
            backgroundColor: "green",
            width: "40px",
            cursor: "pointer",
            border: "2px solid white",
            borderRadius: "50%",
            height: "40px",
            boxShadow: "0 10px 12px rgba(0, 0, 0, 0.2)",

            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            marginRight: "40px",
            marginTop: "20px",
            visibility: "hidden",
          }}
        >
          <img src="../imgs/excel.png" width={30} />
        </div>
      </div>
      <div
        style={{
          width: "95%",
          margin: "auto",
          height: "470px",
          marginTop: "30px",
          borderTopLeftRadius: "10px",
          borderTopRightRadius: "10px",
          boxShadow: "13px 10px 20px 12px rgba(0, 0, 0, 0.2)",
        }}
      >
        <div
          style={{
            background: "linear-gradient(to right, #0271e0,#7193b5)",
            width: "100%",
            margin: "auto",
            marginTop: "30px",
            borderTopLeftRadius: "10px",
            borderTopRightRadius: "10px",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "60px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div
              style={{ display: "flex", alignItems: "center", color: "white" }}
            >
              <FormatListBulletedIcon
                style={{ marginLeft: "20px", fontSize: "24px" }}
              />
              <p
                style={{
                  fontSize: "20px",
                  marginLeft: "20px",
                  fontWeight: 400,
                }}
              >
                List des superviseurs
              </p>
            </div>
            <input
              style={{
                width: "200px",
                height: "60%",
                marginLeft: "auto",
                marginRight:"10px",
                border: "1px solid #adadad",
                outline: "none",
                padding: "10px",
                borderRadius: "4px",
                fontSize: "15px",
              }}
              placeholder="Rechercher ..."
            />
              <button
                style={{
                  width: "100px",
                  height: "60%",
                  marginRight: "20px",
                  backgroundColor: "white",
                  borderRadius: "3px",
                }}
                onClick={handleOpen}
              >
                <AddIcon /> Ajouter
              </button>
          </div>
        </div>
        <div
          style={{
            backgroundColor: "green",
            width: "97%",
            margin: "auto",
            marginTop: "20px",
          }}
        >
          <TableSuperviseur />
        </div>
      </div>
    </div>
  );
}
