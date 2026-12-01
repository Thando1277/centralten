const validateProperty = (propertyData) => {
    const {
        property_name,
        property_type,
        street_address,
        suburb,
        city,
        province,
        postal_code,
        description
    } = propertyData

    if (
        !property_name ||
        !property_type ||
        !street_address ||
        !suburb ||
        !city ||
        !province
    ) {
        return "PLease provide all required property fields."
    }

    if (!propertyData || typeof propertyData !== "object" || Array.isArray(propertyData)) {
        return "Invalid property data"
    }

    if (
        typeof property_name !== "string" ||
        property_name.trim().length < 2 ||
        property_name.trim().length > 150
    ) {
        return "Property name must be between 2 and 150 characters."
    }

    const allowedPropertyTypes = [
        "Apartment",
        "House",
        "Townhouse",
        "Flat",
        "Commercial",
        "Other"
    ];

    if (
        typeof property_type !== "string" ||
        !allowedPropertyTypes.includes(property_type.trim())
    ) {
        return "Please select a valid property type"
    }

    if (
        typeof street_address !== "string" ||
        street_address.trim().length < 3 ||
        street_address.trim().length > 255
    ) {
        return "Street address must be between 3 and 255 characters.";
    }

    if (
        typeof suburb !== "string" ||
        suburb.trim().length < 2 ||
        suburb.trim().length > 100
    ) {
        return "Suburb must be between 2 and 100 charcters.";
    }

    if (
        typeof city !== "string" ||
        city.trim().length < 2 ||
        city.trim().length > 100
    ) {
        return "City must be between 2 and 100 characters."
    }

    if (
        typeof province !== "string" ||
        province.trim().length < 2 ||
        province.trim().length > 100
    ) {
        return "City must be between 2 and 100 characters.";
    }

    if (
        postal_code !== undefined &&
        postal_code !== null &&
        postal_code !== "" &&
        (typeof postal_code !== "string" ||
            !/^[0-9]{4}$/.test(postal_code.trim()))
    ) {
        return "Please provide a valid 4-digit postal code.";
    }

    if(
        description !== undefined &&
        description !== null &&
        (typeof description !== "string" ||
            description.trim().length > 1000
        )
    ){
        return "Description must not exceed 1000 characters.";
    }

    return null;
}

module.exports = {
    validateProperty
}