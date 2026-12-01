const propertyService = require("../services/property.service");
const propertyValidator = require("../validators/property.validator");

const createProperty = async (req, res) => {
    try {
        const propertyData = req.body;

        const landlordId = req.user.id;

        const validationError = propertyValidator.validateProperty(propertyData);

        if (validationError) {
            return res.status(400).json({
                success: false,
                message: validationError
            })
        }

        const property = await propertyService.createProperty(propertyData, req.accessToken, landlordId);

        return res.status(201).json({
            success: true,
            message: "Property created successfully.",
            property
        });
    } catch (error) {
        console.error("Create property error, ", error);

        return res.status(500).json({
            message: "Unable to create property."
        });
    }
}

const getProperties = async (req, res) => {
    try {
        const properties = await propertyService.getProperties(req.accessToken);

        return res.status(200).json({
            success: true,
            properties
        });

    } catch (error) {
        console.error("Get proeprties error, ", error);

        return res.status(500).json({
            success: false,
            message: "Unable to retreive properties."
        })
    }
}

const getPropertyById = async (req, res) => {
    try {
        const propertyId = req.params.propertyId;

        const property = await propertyService.getPropertyById(propertyId, req.accessToken);

        return res.status(200).json({
            success: true,
            property
        });

    } catch (error) {
        if(error.code === "PGRST116"){
            return res.status(404).json({
                success: false,
                message: "Property not found."
            })
        }

        console.error("Get property by ID error, ", error);

        return res.status(500).json({
            success: false,
            message: "Unable to retrieve property."
        });
    }
}

const updateProperty = async (req, res) => {
    try {
        const propertyId = req.params.propertyId;
        const propertyData = req.body;

        const validationError = propertyValidator.validateProperty(propertyData);

        if (validationError) {
            return res.status(400).json({
                success: false,
                message: validationError
            })
        }

        const property = await propertyService.updateProperty(
            propertyId,
            propertyData,
            req.accessToken
        );

        return res.status(200).json({
            success: true,
            message: "Property updated successfully.",
            property
        });


    } catch (error) {
        if (error.code === "PGRST116") {
            return res.status(404).json({
                success: false,
                message: "Property not found."
            });
        }

        console.error("Update property error, ", error);

        return res.status(500).json({
            success: false,
            message: "Unable to update property."
        });
    }
}

const archiveProperty = async (req, res) => {

    try {
        const propertyId = req.params.propertyId;

        const property = await propertyService.archiveProperty(propertyId, req.accessToken);

        return res.status(200).json({
            success: true,
            message: "Property archived successfully.",
            property
        });

    } catch (error) {
        if(error.code === "PGRST116"){
            return res.status(404).json({
                success: false,
                message: "Property not found."
            })
        }

        console.error("Archive property error, ", error);

        return res.status(500).json({
            success: false,
            message: "Unable to archive property."
        })
    }
}

module.exports = {
    createProperty,
    getProperties,
    getPropertyById,
    updateProperty,
    archiveProperty
}