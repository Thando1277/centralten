const express = require("express");
const router = express.Router();

const leaseController = require("../controllers/lease.controller");

const { authenticateUser } = require("../middleware/auth.middleware");
const { loadUserProfile } = require("../middleware/profile.middleware");
const { authorizeRoles } = require("../middleware/role.middleware");

const { validateCreateLease } = require("../validators/lease.validator");

router.post(
    "/",
    authenticateUser,
    loadUserProfile,
    authorizeRoles("landlord"),
    validateCreateLease,
    leaseController.createLease
);

module.exports = router;