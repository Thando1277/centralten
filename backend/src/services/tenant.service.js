const { createUserClient } = require("../config/database");

const getTenantProfile = async (accessToken, userId) => {
    const supabase = createUserClient(accessToken);

    const { data, error} = await supabase
        .from("tenants")
        .select("*")
        .eq("user_id", userId)
        .single();

    if(error){
        throw error;
    }

    return data;
}


const updateTenantProfile = async (accessToken, userId, profileData) => {
    const supabase = createUserClient(accessToken);

    const { data, error } = await supabase
        .from("tenants")
        .update({
            id_number: profileData.id_number,
            date_of_birth: profileData.date_of_birth,
            emergency_contact_name: profileData.emergency_contact_name,
            emergency_contact_phone: profileData.emergency_contact_phone
        })
        .eq("user_id", userId)
        .select()
        .single();

    if(error){
        throw error;
    }

    return data;
}

module.exports = {
    getTenantProfile,
    updateTenantProfile
}