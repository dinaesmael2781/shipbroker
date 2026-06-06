const pool=require('../database');

exports.addCargo= async (cargo_name,quantity,load_port,discharge_port,laycan_from,laycan_to,email_id)=>
{
  if(
    !cargo_name ||
     quantity === undefined ||
    quantity === null ||
    !load_port ||
    !discharge_port
)
{
    return {
        success:false,
        message:'cargo_name, quantity, load_port and discharge_port are required'
    };
}
if(quantity <= 0)
{
    return {
        success:false,
        message:'quantity must be greater than zero'
    };
}
  const result=await pool.query(`insert into cargoes(cargo_name,quantity,load_port,discharge_port,laycan_from,laycan_to,email_id) 
    values ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,[cargo_name,quantity,load_port,discharge_port,laycan_from,laycan_to,email_id]);
    return result.rows[0];
}

exports.getallCargo=async()=>
{
  const result=await pool.query('select * from cargoes order by id desc');
  return result.rows;
}
exports.getCargobyid=async (cid)=>{
  if(!cid)
  {
      return {success:false,message:"cargo id is required"}
  }
  const result=await pool.query('select * from cargoes where id=$1',[cid]);
  if(result.rows.length===0){
    return {success:false,message:"cargo not exists"}
  }
  return {success:true,message:"cargo data",data:result.rows[0]}
}
exports.searchCargoByName = async (cargoName) =>
{
    if(!cargoName)
    {
        return {
            success:false,
            message:'cargo name is required',
            data:null
        };
    }

    const result = await pool.query(
        `SELECT *
         FROM cargoes
         WHERE UPPER(cargo_name)
         LIKE UPPER($1)
         ORDER BY id DESC`,
        [`%${cargoName}%`]
    );

    return {
        success:true,
        message:'cargo search result',
        data:result.rows
    };
}