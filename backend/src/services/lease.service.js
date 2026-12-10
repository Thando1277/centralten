const { createUserClient } = require("../config/database");

const createLease = async (accessToken, leaseData) => {
    const supabase = createUserClient(accessToken);

    const { data, error} = await supabase
        .from("leases")
        .insert({
            room_id: leaseData.room_id,
            tenant_id: leaseData.tenant_id,
            start_date: leaseData.start_date,
            end_date: leaseData.end_date,
            monthly_rent: leaseData.monthly_rent,
            deposit_amount: leaseData.deposit_amount ?? 0,
            deposit_paid: 0,
            payment_due_day: leaseData.payment_due_day,
            notice_period_days: leaseData.notice_period_days ?? null,
            lease_status: "pending"
        })
        .select()
        .single();

    if(error){
        throw error;
    }

    return data;
}

module.exports = {
    createLease
}