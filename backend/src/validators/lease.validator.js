const isValidUUID = (value) => {
    return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
};

const isValidDate = (value) => {
    if(typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)){
        return false;
    }

    const date = new Date(value);

    return !isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
};

const validateCreateLease = (req, res, next) => {
    const allowedFields = [
        "rood_id",
        "tenant_id",
        "start_date",
        "end_date",
        "monthly_rent",
        "deposit_amount",
        "payment_due_day",
        "notice_period_days"
    ];

    if(
        !req.body ||
        typeof req.body  !== "object" ||
        Array.isArray(req.body) ||
        Object.keys(req.body).length === 0
    ){
        return res.status(400).json({
            success: false,
            message: "Please provide lease details."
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

    const {
        room_id,
        tenant_id,
        start_date,
        end_date,
        monthly_rent,
        deposit_amount,
        payment_due_day,
        notice_period_days
    } = req.body;

    if(!isValidUUID(room_id) || !isValidUUID(tenant_id)){
        return res.status(400).json({
            success: false,
            message: "Please provide valid room and tenant IDs."
        });
    }

    if(end_date !== undefined && end_date !== null){
        if(!isValidDate(end_date) || end_date < start_date){
            return res.status(400).json({
                success: false,
                message: "Please provide a valid end date that is not before the start date."
            })
        }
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

    if(
        deposit_amount !== undefined &&
        (
            typeof deposit_amount !== "number" ||
            !Number.isFinite(deposit_amount) ||
            deposit_amount < 0
        )
    ){
        return res.status(400).json({
            success: false,
            message: "Deposit amount must be a valid non-negative number."
        })
    }

    if(
        !Number.isInteger(payment_due_day) ||
        payment_due_day < 1 ||
        payment_due_day > 28
    ){
        return res.status(400).json({
            success: false,
            message: "Payment due day must be between 1 and 28"
        });
    }

    if(
        notice_period_days !== undefined &&
        notice_period_days !== null &&
        (
            !Number.isInteger(notice_period_days) ||
            notice_period_days < 0
        )
    ){
        return res.status(400).json({
            success: false,
            message: "Notice period must be a non-negative whole number."
        });
    }

    next();
}

module.exports = {
    validateCreateLease
}