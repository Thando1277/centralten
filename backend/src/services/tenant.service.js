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

module.exports = {
    getTenantProfile
}