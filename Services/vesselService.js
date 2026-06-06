const pool=require('../database');

exports.addVessel= async (vessel_name,capacity,open_port,available_from,email_id)=>
{
  if(
    !vessel_name ||
     capacity === undefined ||
    capacity === null ||
    !open_port ||
    !available_from
)
{
    return {
        success:false,
        message:'vessel_name, capacity, open_port and available_from are required'
    };
}
if(capacity <= 0)
{
    return {
        success:false,
        message:'capacity must be greater than zero'
    };
}
  const result=await pool.query(`insert into vessels(vessel_name,capacity,open_port,available_from,email_id) 
    values ($1,$2,$3,$4,$5) RETURNING *`,[vessel_name,capacity,open_port,available_from,email_id]);
    return result.rows[0];
}

exports.getallVessel=async()=>
{
  const result=await pool.query('select * from vessels order by id desc');
  return result.rows;
}
exports.getVesselbyid=async (vid)=>{
  if(!vid)
  {
      return {success:false,message:"vessel id is required"}
  }
  const result=await pool.query('select * from vessels where id=$1',[vid]);
  if(result.rows.length===0){
    return {success:false,message:"vessel not exists"}
  }
  return {success:true,message:"vessel data",data:result.rows[0]}
}