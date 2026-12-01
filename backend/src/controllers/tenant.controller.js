const tenantService = require("../services/tenant.service");

const getTenantProfile = async (req, res) => {
    try{
        const tenant = await tenantService.getTenantProfile(req.accessToken, req.user.id);

        return res.status(200).json({
            success: true,
            tenant
        });


    }catch(error){
        console.error("Get tenant profile error, ", error);

        return res.status(500).json({
            success: false,
            message: "Failed to retrieve tenant profile."
        });
    }
}

const updateTenantProfile = async (req, res) => {
    try{
        const tenant = await tenantService.updateTenantProfile(req.accessToken, req.user.id, req.body);

        return res.status(200).json({
            success: true,
            message: "Tenant profile updated successfully.",
            tenant
        });

    }catch(error){
        if(error.code === "23505"){
            return res.status(409).json({
                success: false,
                message: "This ID number is already registered."
            });
        }
        
        console.error("Update tenant profile error, ", error);

        return res.status(500).json({
            success: false,
            message: "Failed to update tenant profile."
        });
    }
}

module.exports = {
    getTenantProfile,
    updateTenantProfile
}