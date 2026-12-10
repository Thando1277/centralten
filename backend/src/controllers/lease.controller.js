const leaseService = require("../services/lease.service");

const createLease = async (req, res) => {
    try{
        const lease = await leaseService.createLease(req.accessToken, req.body);

        return res.status(201).json({
            success: true,
            message: "Lease created successfully",
            lease
        });

    }catch(error){
        console.error("Create lease error, ", error);

        if(error.code === "23P01"){
            return res.status(409).json({
                success: false,
                message: "This room already has an overlapping pending or active lease."
            });
        }

        if(error.code === "23514"){
            return res.status(400).json({
                success: false,
                message: "Lease details violate a database constraint."
            })
        }

        return res.status(500).json({
            success: false,
            message: "Failed to create lease"
        })
    }
}

module.exports = {
    createLease
}