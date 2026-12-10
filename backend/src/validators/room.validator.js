const isValidUUID = (value) => {
    return typeof value === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
};

const validateCreateRoom = (req, res, next) => {
    const allowedFields = [
        "property_id",
        "room_number",
        "room_description",
        "monthly_rent"
    ];

    if(
        !req.body ||
        typeof req.body !== "object" ||
        Array.isArray(req.body) ||
        Object.keys(req.body).length === 0
    ){
        return res.status(400).json({
            success: false,
            message: "Please provide room details."
        })
    }

    const unexpectedFields = Object.keys(req.body).filter(field => !allowedFields.includes(field));

    if(unexpectedFields.length > 0){
        return res.status(400).json({
            success: false,
            message: "Request contains unsupported fields.",
            fields: unexpectedFields
        });
    }

    const {
        property_id,
        room_number,
        room_description,
        monthly_rent
    } = req.body;

    if(!isValidUUID(property_id)){
        return res.status(400).json({
            success: false,
            message: "Please provide a valid property id."
        });
    }

    if(
        typeof room_number !== "string" ||
        room_number.trim().length === 0,
        room_number.trim().length > 50
    ){
        return res.status(400).json({
            success: false,
            message: "Room number must be between 1 and 50 characters."
        });
    }

    if(
        room_description !== undefined &&
        room_description !== null &&
        (typeof room_description !== "string" ||
            room_description.trim().length > 1000
        )
    ){
        return res.status(400).json({
            success: false,
            message: "Room description must be text and cannot exceed 1000 characters."
        });
    }

    if(
        typeof monthly_rent !== "number" ||
        !Number.isFinite(monthly_rent) || 
        monthly_rent < 0
    ){
        return res.status(400).json({
            success: false,
            message: "Monthly rent must be a valid non-negative number."
        });
    }

    req.body.room_number = room_number.trim();

    if(typeof room_description === "string"){
        req.body.description = room_description.trim() || null;
    }

    next();
}

const validateUpdateRoom = (req, res, next) => {
    const allowedFields = [
        "room_number",
        "room_description",
        "monthly_rent"
    ];

    if(
        !req.body ||
        typeof req.body !== "object" ||
        Array.isArray(req.body) ||
        Object.keys(req.body).length === 0
    ){
        return res.status(400).json({
            success: false,
            message: "Please provide at least one field to update."
        });
    }

    const unexpectedFields = Object.keys(req.body).filter(
        field => !allowedFields.includes(field)
    );

    if(unexpectedFields.length > 0){
        return res.status(400).json({
            success: false,
            message: "Request contains unsupported fields.",
            fields: unexpectedFields
        });
    }

    const { room_number, room_description, monthly_rent} = req.body;

    if(
        room_number !== undefined &&
        (typeof room_number !== "string" ||
            room_number.trim().length === 0 ||
            room_number.trim().length > 50
        )
    ){
        return res.status(400).json({
            success: false,
            message: "Room number must be bewteen 1 and 50 characters."
        });
    }

    if(
        room_description !== undefined &&
        room_description !== null &&
        (typeof room_description !== "string" ||
            room_description.trim().length > 1000
        )
    ){
        return res.status(400).json({
            success: false,
            message: "Room description must be text and cannot exceed 1000 characters."
        });
    }

    if(
        monthly_rent !== undefined &&
        (typeof monthly_rent !== "number" ||
            !Number.isFinite(monthly_rent) ||
            monthly_rent < 0
        )
    ){
        return res.status(400).json({
            success: false,
            message: "Monthly rent must be a valid non-negative number."
        });
    }

    if(room_number !== undefined){
        req.body.room_number = room_number.trim();
    }

    if(typeof room_description !== "string"){
        req.body.room_description = room_description.trim() || null;
    }

    next();
}

const validateRoomStatus = (req, res, next) => {
    if (
        !req.body ||
        typeof req.body !== "object" ||
        Array.isArray(req.body) ||
        Object.keys(req.body).length !== 1
    ) {
        return res.status(400).json({
            success: false,
            message: "Please provide a valid room status."
        });
    }

    const { room_status } = req.body;

    if (!["available", "maintenance"].includes(room_status)) {
        return res.status(400).json({
            success: false,
            message: "Room status must be either available or maintenance."
        });
    }

    next();
};

module.exports = {
    validateCreateRoom,
    validateUpdateRoom,
    validateRoomStatus
};