const roomService = require("../services/room.service");

const createRoom = async (req, res) => {
    try{
        const room = await roomService.createRoom(req.accessToken, req.body);

        return res.status(200).json({
            success: true,
            message: "Room created successfully.",
            room
        });
        
    }catch(error){
        console.error("Create room error, ", error);

        if(error.code === "23505"){
            return res.status(400).json({
                success: false,
                message: "A room with thi number already exists in this property."
            });
        }

        if(error.code === "23514"){
            return res.status(400).json({
                success: false,
                message: "Room details violate a database constraint."
            });
        }

        if(error.code === "23503"){
            return res.status(400).json({
                success: false,
                message: "The specified property could not be found."
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to create room."
        });
    }
}

const getRooms = async (req, res) => {
    try{
        const rooms = await roomService.getRooms(req.accessToken);

        return res.status(200).json({
            success: true,
            count: rooms.length,
            rooms
        });

    }catch(error){
        console.error("Get rooms error, ", error);

        return res.status(500).json({
            success: false,
            message: "Failed to retrieve rooms."
        });
    }
}

const getRoomById = async (req, res) => {
    try{
        const room = await roomService.getRoomById(req.accessToken, req.params.roomId);

        return res.status(200).json({
            success: true,
            room
        });

    }catch(error){
        console.error("Get room by ID error, ", error);

        if(error.code === "PGRST116"){
            return res.status(404).json({
                success: false,
                message: "Room not found."
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to retrieve room."
        });
    }
};

const updateRoom = async (req, res) => {
    try{
        const room = await roomService.updateRoom(req.accessToken, req.params.roomId, req.body);

        return res.status(200).json({
            success: true,
            message: "Room updated successfully.",
            room
        });

    }catch(error){
        console.error("Error updating room, ", error);

        if(error.code === "PGRST116"){
            return res.status(404).json({
                success: false,
                message: "Room not found."
            });
        }

        if(error.code === "23505"){
            return res.status(400).json({
                success: false,
                message: "A room with this number alread exists in this property."
            });
        }

        if(error.code === "23514"){
            return res.status(400).json({
                success: false,
                message: "Room details violate a database constraint."
            });
        }

        if(error.code === "42501"){
            return res.status(400).json({
                success: false,
                message: "You are not authorized to update this room."
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to update room."
        });
    }
}

const updateRoomStatus = async (req, res) => {
    try{
        const room = await roomService.updateRoomStatus(req.accessToken, req.params.roomId, req.body.room_status);

        return res.status(200).json({
            success: true,
            message: "Room status updated successfully.",
            room
        });


    }catch(error){
        console.error("Update room status error, ", error);

        if(error.code === "ROOM_HAS_ACTIVE_LEASE"){
            return res.status(409).json({
                success: false,
                message: error.message
            });
        }

        if(error.code == "PGRST116"){
            return res.status(404).json({
                success: false,
                message: "Room not found."
            });
        }

        if(error.code === "42501"){
            return res.status(403).json({
                success: false,
                message: "You are not authorized to update this room."
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to update room status."
        })
    }
}
module.exports = {
    createRoom,
    getRooms,
    getRoomById,
    updateRoom,
    updateRoomStatus
}