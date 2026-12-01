
const express = require("express");
const router = express.Router();

const tenantController = require("../controllers/tenant.controller");

const { authenticateUser } = require("../middleware/auth.middleware");
const { loadUserProfile } = require("../middleware/profile.middleware");
const { authorizeRoles } = require("../middleware/role.middleware");

router.get(
    "/profile",
    authenticateUser,
    loadUserProfile,
    authorizeRoles("tenant"),
    tenantController.getTenantProfile
);

module.exports = router;
