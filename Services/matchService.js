const pool = require('../database');

exports.findMatchesForCargo = async (cargoId) =>
{
    const cargo = await pool.query(
        'SELECT * FROM cargoes WHERE id = $1',
        [cargoId]
    );

    if (cargo.rows.length === 0)
    {
        return {
            success: false,
            message: 'cargo not found'
        };
    }

    const cargoData = cargo.rows[0];

    const vessels = await pool.query(
        'SELECT * FROM vessels ORDER BY id DESC'
    );

    if (vessels.rows.length === 0)
    {
        return {
            success: false,
            message: 'no vessels registered'
        };
    }

    // حذف النتائج القديمة وإعادة الحساب
    await pool.query(
        'DELETE FROM matches WHERE cargo_id = $1',
        [cargoId]
    );

    for (let i = 0; i < vessels.rows.length; i++)
    {
        let availbecap = 0;
        let availbedate = 0;

        const vessel = vessels.rows[i];

        // Capacity Score
        if (cargoData.quantity <= vessel.capacity)
        {
            availbecap =
                (cargoData.quantity / vessel.capacity) * 70;
        }

        // Date Score
        const datefrom = new Date(cargoData.laycan_from);
        const dateto = new Date(cargoData.laycan_to);
        const vdate = new Date(vessel.available_from);

        //if (vdate >= datefrom && vdate <= dateto)
        //{
          //availbedate = 30;
        //}
if(vdate >= datefrom && vdate <= dateto)
{
    const diffTime = Math.abs(vdate - datefrom);
    const diffDays = Math.floor(
        diffTime / (1000 * 60 * 60 * 24)
    );

    switch(diffDays)
    {
        case 0:
            availbedate = 30;
            break;

        case 1:
            availbedate = 25;
            break;

        case 2:
            availbedate = 20;
            break;

        case 3:
            availbedate = 15;
            break;

        case 4:
            availbedate = 10;
            break;

        default:
            availbedate = 5;
            break;
    }
}
else
{
    availbedate = 0;
}
        // حفظ السفن المطابقة فقط
        if (availbecap > 0 && availbedate > 0)
        {
            const sumscore = availbecap + availbedate;

            const notes =
                `matching score is: ${sumscore.toFixed(2)} %`;

            await pool.query(
                `INSERT INTO matches
                (
                    cargo_id,
                    vessel_id,
                    score,
                    notes
                )
                VALUES ($1,$2,$3,$4)`,
                [
                    cargoData.id,
                    vessel.id,
                    sumscore,
                    notes
                ]
            );
        }
    }

    const result = await pool.query(
        `SELECT *
         FROM matches
         WHERE cargo_id = $1
         ORDER BY score DESC`,
        [cargoData.id]
    );

    return {
        success: true,
        message: 'matching completed',
        data: result.rows
    };
};


exports.getMatchesByCargoId = async (cargoId) =>
{
    if(!cargoId)
    {
        return {
            success:false,
            message:'cargo id is required',
            data:null
        };
    }

    const result = await pool.query(
        `SELECT
            m.id,
            m.score,
            m.notes,
            m.created_at,
            c.id as cargo_id,
            c.cargo_name,
            c.quantity,
            c.email_id,
            v.id as vessel_id,
            v.vessel_name,
            v.capacity
        FROM matches m
        INNER JOIN cargoes c
            ON c.id = m.cargo_id
        INNER JOIN vessels v
            ON v.id = m.vessel_id
        WHERE m.cargo_id = $1
        ORDER BY m.score DESC`,
        [cargoId]
    );

    return {
        success:true,
        message:'cargo matches',
        data:result.rows
    };
}