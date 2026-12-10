const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const authRoutes = require("./routes/auth.routes");
const propertyRoutes = require("./routes/property.routes");
const tenantRoutes = require("./routes/tenant.routes");
const leaseRoutes = require("./routes/lease.routes");
const roomRoutes = require("./routes/room.routes");

const app = express();

// sdecurity middleware
app.use(helmet());

//parisng incoming JSON requests
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/properties", propertyRoutes);
app.use("/api/tenants", tenantRoutes);
app.use("/api/leases", leaseRoutes);
app.use("/api/rooms", roomRoutes);

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "CentralTen API is running."
    });
});

//allowing frontend communication
app.use(cors());

module.exports = app;