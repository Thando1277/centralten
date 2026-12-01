
const express = require("express");
const router = express.Router();

const tenantController = require("../controllers/tenant.controller");

const { authenticateUser } = require("../middleware/auth.middleware");
const { loadUserProfile } = require("../middleware/profile.middleware");
const { authorizeRoles } = require("../middleware/role.middleware");
const { validateTenantProfile } = require("../validators/tenant.validator");

router.get(
    "/profile",
    authenticateUser,
    loadUserProfile,
    authorizeRoles("tenant"),
    tenantController.getTenantProfile
);

router.put(
    "/profile",
    authenticateUser,
    loadUserProfile,
    authorizeRoles("tenant"),
    validateTenantProfile,
    tenantController.updateTenantProfile
);

module.exports = router;
