const express = require("express");

const router = express.Router();

const propertyController = require("../controllers/property.controller");

const { authenticateUser } = require("../middleware/auth.middleware");
const { loadUserProfile } = require("../middleware/profile.middleware");
const { authorizeRoles } = require("../middleware/role.middleware");

router.post("/", authenticateUser, loadUserProfile, authorizeRoles("landlord"), propertyController.createProperty);

router.get("/",authenticateUser, loadUserProfile, authorizeRoles("landlord"), propertyController.getProperties);

router.get("/:propertyId", authenticateUser, loadUserProfile, authorizeRoles("landlord"), propertyController.getPropertyById);

router.put("/:propertyId", authenticateUser, loadUserProfile, authorizeRoles("landlord"), propertyController.updateProperty);

router.patch("/:propertyId/archive", authenticateUser, loadUserProfile, authorizeRoles("landlord"), propertyController.archiveProperty);

module.exports = router;