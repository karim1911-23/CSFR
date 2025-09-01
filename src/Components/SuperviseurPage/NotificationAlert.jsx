import React, { use } from "react";
import {
  Box,
  Paper,
  Typography,
  Button,
  IconButton,
  Collapse,
  styled,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import { useNavigate } from "react-router-dom";
import { useNotification } from "../../Contexts/NotificationContexte";

const NotificationCard = styled(Paper)(({ theme }) => ({
  position: "fixed",
  bottom: 24,
  right: 24,
  width: 350,
  padding: theme.spacing(2),
  borderRadius: 12,
  boxShadow: theme.shadows[6],
  zIndex: 1400,
  marginRight: "16px",
  backgroundColor: theme.palette.background.paper,
  borderLeft: `4px solid ${theme.palette.primary.main}`,
}));

const NotificationAlert = ({
  open,
  onClose,
  onView,
  message = "Nouvelle notification",
  severity = "info",
}) => {
  const { show, setShow, notificationId, setNotificationId } =
    useNotification();
  if (!open) return null;

  return (
    <Collapse in={open}>
      <NotificationCard>
        <Box display="flex" alignItems="flex-start">
          <NotificationsActiveIcon color={severity} sx={{ mr: 1.5, mt: 0.5 }} />

          <Box flexGrow={1}>
            <Typography variant="subtitle1" fontWeight={500}>
              Notification
            </Typography>
            <Typography variant="body2" sx={{ mt: 0.5 }}>
              {message}
            </Typography>
          </Box>

          <IconButton size="small" onClick={onClose} sx={{ ml: 1 }}>
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>

        <Box display="flex" justifyContent="flex-end" mt={2} gap={1}>
          <Button
            variant="outlined"
            size="small"
            onClick={onClose}
            sx={{ textTransform: "none" }}
          >
            Fermer
          </Button>
          <Button
            variant="contained"
            size="small"
            onClick={onView}
            sx={{ textTransform: "none" }}
          >
            Consulter
          </Button>
        </Box>
      </NotificationCard>
    </Collapse>
  );
};

export default NotificationAlert;
