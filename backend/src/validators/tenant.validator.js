
const isValidSouthAfricanId = (idNumber) => {
    if(!/^\d{13}$/.test(idNumber)){
        return false;
    }

    const digits = idNumber.split("").map(Number);

    let sum = 0;

    for(let i = 0; i < 12; i++){
        let digit = digits[i];

        if(i % 2 === 1){
            digit *= 2;

            if(digit > 9){
                digit -=9;
            }
        }

        sum += digit;
    }

    const checksum = (10 - (sum % 10)) % 10;

    return checksum === digits[12];
}


const validateTenantProfile = (req, res, next) => {
    if(
        !req.body ||
        typeof req.body !== "object" ||
        Array.isArray(req.body) ||
        Object.keys(req.body).length === 0
    ){
        return res.status(400).json({
            success: false,
            message: "Please provide at least one field to update."
        })
    }

    const allowedFields = [
        "id_number",
        "date_of_birth",
        "emergency_contact_name",
        "emergency_contact_phone"
    ];

    const unexpectedFields = Object.keys(req.body).filter(
        field => !allowedFields.includes(field)
    );

    if(unexpectedFields.length > 0 ){
        return res.status(400).json({
            success: false,
            message: "Request contains unsupported fields.",
            fields: unexpectedFields
        });
    }

    const { id_number } = req.body;

    if(
        id_number !== undefined &&
        id_number !== null &&
        (
            typeof id_number !== "string" ||
            !isValidSouthAfricanId(id_number)
        )
    ){
        return res.status(400).json({
            success: false,
            message: "Please provide a valid South African ID number."
        })
    }

    const { date_of_birth } = req.body;

    if(date_of_birth !== undefined && date_of_birth !== null){
        if(typeof date_of_birth !== "string"){
            return res.status(400).json({
                success: false,
            message: "Date of birth must be provided as a string in YYYY-MM-DD format."
            });
        }

        const date = new Date(date_of_birth);

        const isValidFormat = /^\d{4}-\d{2}-\d{2}$/.test(date_of_birth);

        const isValidDate = !isNaN(date.getTime()) &&
                            date.toISOString().slice(0,10) === date_of_birth;

        const isFutureDate = date > new Date();

        if(!isValidFormat || !isValidDate || isFutureDate){
            return res.status(400).json({
                success: false,
                message: "Please provide a valid date of birth that is not in the future."
            })
        }
    }

    const { emergency_contact_name } = req.body;

    if(emergency_contact_name !== undefined && emergency_contact_name !== null &&
        ( typeof emergency_contact_name !== "string" ||
            emergency_contact_name.trim().length < 2 ||
            emergency_contact_name.trim().length > 100
        )
    ){
        return res.status(400).json({
            success: false,
            message: "Emergency contact name must be bewteen 2 and 100 characters."
        });
    }

    const { emergency_contact_phone } = req.body;

    if(
        emergency_contact_phone !== undefined &&
        emergency_contact_phone !== null &&
        (
            typeof emergency_contact_phone !== "string" ||
            !/^(\+27|0)[6-8][0-9]{8}$/.test(emergency_contact_phone)
        )
    ){
        return res.status(400).json({
            success: false,
            message: "Please provide a valid South African phone number."
        });
    }


    next();
}

module.exports = {
    validateTenantProfile
}