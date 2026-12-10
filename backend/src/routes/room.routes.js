const express = require("express");
const router = express.Router();

const roomController = require("../controllers/room.controller");

const { authenticateUser } = require("../middleware/auth.middleware");
const { loadUserProfile } = require("../middleware/profile.middleware");
const { authorizeRoles } = require("../middleware/role.middleware");

const { validateCreateRoom, validateUpdateRoom, validateRoomStatus} = require("../validators/room.validator");

router.post(
    "/",
    authenticateUser,
    loadUserProfile,
    authorizeRoles("landlord"),
    validateCreateRoom,
    roomController.createRoom
);

router.get(
    "/",
    authenticateUser,
    loadUserProfile,
    authorizeRoles("landlord"),
    roomController.getRooms
);

router.get(
    "/:roomId",
    authenticateUser,
    loadUserProfile,
    authorizeRoles("landlord"),
    roomController.getRoomById
);

router.put(
    "/:roomId",
    authenticateUser,
    loadUserProfile,
    authorizeRoles("landlord"),
    validateUpdateRoom,
    roomController.updateRoom
);

router.patch(
    "/:roomId/status",
    authenticateUser,
    loadUserProfile,
    authorizeRoles("landlord"),
    validateRoomStatus,
    roomController.updateRoomStatus
)

module.exports = router;