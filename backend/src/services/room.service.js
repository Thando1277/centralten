const { createUserClient } = require("../config/database");

const createRoom = async (accessToken, roomData) => {
    const supabase = createUserClient(accessToken);

    const { data, error } = await supabase
        .from("rooms")
        .insert({
            property_id: roomData.property_id,
            room_number: roomData.room_number,
            room_description: roomData.room_description,
            monthly_rent: roomData.monthly_rent
        })
        .select()
        .single();

    if(error){
        throw error;
    }

    return data;
};

const getRooms = async (accessToken) => {
    const supabase = createUserClient(accessToken);

    const { data, error} = await supabase
        .from("rooms")
        .select(
            `*,
            properties (
                property_id,
                property_name,
                city
            )`
        )
        .order("created_at", { ascending: false});

    if(error){
        throw error;
    }

    return data;
}

const getRoomById = async (accessToken, roomId) => {
    const supabase = createUserClient(accessToken);

    const { data, error } = await supabase
        .from("rooms")
        .select(`
            *,
            properties(
                property_id,
                property_name,
                city
            )
        `)
        .eq("room_id", roomId)
        .single();
    
    if(error){
        throw error;
    }

    return data;
}

const updateRoom = async (accessToken, roomId, roomData) => {
    const supabase = createUserClient(accessToken);

    const { data, error } = await supabase
        .from("rooms")
        .update({
            ...roomData
        })
        .eq("room_id", roomId)
        .select()
        .single();
    if(error){
        throw error;
    }

    return data;
};

const updateRoomStatus = async (accessToken, roomId, roomStatus) => {
    const supabase = createUserClient(accessToken);

    const { data: leases, error: leaseError} = await supabase
        .from("leases")
        .select("lease_id")
        .eq("room_id", roomId)
        .in("lease_status", ["pending", "active"])
        .limit(1);

    if(leaseError){
        throw leaseError;
    }

    if(leases.length > 0){
        const error = new Error(
            "Room status cannot be changed while a pending or active lease exists."
        );

        error.code = "ROOM_HAS_ACTIVE_LEASE";

        throw error;
    }

    const { data, error} = await supabase
        .from("rooms")
        .update({
            room_status: roomStatus
        })
        .eq("room_id", roomId)
        .select()
        .single();

    if(error){
        throw error;
    }

    return data;
};

module.exports = {
    createRoom,
    getRooms,
    getRoomById,
    updateRoom,
    updateRoomStatus
}