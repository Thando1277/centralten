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

module.exports = {
    getTenantProfile
}