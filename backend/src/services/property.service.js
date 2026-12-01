const { createUserClient } = require("../config/database");

const createProperty = async (propertyData, accessToken, landlordId) => { 
    const {
        property_name,
        property_type,
        street_address,
        suburb,
        city,
        province,
        postal_code,
        description,
    } = propertyData;

    const userSupabase = createUserClient(accessToken);

    const { data, error } = await userSupabase
        .from("properties")
        .insert([
            {
                landlord_id: landlordId,
                property_name,
                property_type,
                street_address,
                suburb,
                city,
                province,
                postal_code,
                description
            }
        ])
        .select()
        .single();

        if(error){
            throw error;
        }

        return data;
}

const getProperties = async (accessToken) => {
    const userSupabase = createUserClient(accessToken);

    const { data, error } = await userSupabase
        .from("properties")
        .select("*")
        .order("created_at", { ascending: false});

    if(error){
        throw error;
    }

    return data;
}

const getPropertyById = async (propertyId, accessToken) => {
    const userSupabase = createUserClient(accessToken);

    const { data, error}  = await userSupabase
        .from("properties")
        .select("*")
        .eq("property_id", propertyId)
        .single();
    
    if(error){
        throw error;
    }

    return data;
}

const updateProperty = async (propertyId, propertyData, accessToken) => {
    const userSupabase = createUserClient(accessToken);

    const { 
        property_name,
        property_type,
        street_address,
        suburb,
        city,
        province,
        postal_code,
        description
    } = propertyData;

    const {data, error} = await userSupabase
        .from("properties")
        .update({
            property_name,
            property_type,
            street_address,
            suburb,
            city,
            province,
            postal_code,
            description
        })
        .eq("property_id", propertyId)
        .select()
        .single();

    if(error){
        throw error;
    }

    return data;
}

const archiveProperty = async (propertyId, accessToken) => {
    const userSupabase = createUserClient(accessToken);

    const { data, error} = await userSupabase
        .from("properties")
        .update({
            is_archived: true
        })
        .eq("property_id", propertyId)
        .select()
        .single();
    
    if(error){
        throw error;
    }

    return data;
};

module.exports = {
    createProperty,
    getProperties,
    getPropertyById,
    updateProperty,
    archiveProperty
}