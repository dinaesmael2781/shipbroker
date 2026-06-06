const pool=require('../database');

exports.addemail=async(sender_email,subject,email_body)=>
{
  if(
    !sender_email ||
      !subject ||
    !email_body
    )
{
    return {
        success:false,
        message:'sender_email, subject and email_body are required',
        data:null
    };
}
if(!sender_email.includes('@'))
{
    return {
        success:false,
        message:'invalid email address',
        data:null
    };
}
const result=await pool.query(`insert into emails(sender_email,subject,email_body) 
    values ($1,$2,$3) RETURNING *`,[sender_email,subject,email_body]);
    return {
        success:true,
        message:'email added successfully',
        data:result.rows[0]}
}

exports.getallemails=async()=>
{
  
const result=await pool.query('select * from emails order by id desc');
    return {
        success:true,
        message:'All emails registered',
        data:result.rows}
}

exports.getemailbyid=async (email_id)=>{
  if(!email_id)
  {
        return {success:false,message:"Email id is required",data:null}
  }
  const result=await pool.query('select * from emails where id=$1',[email_id]);
  if(result.rows.length===0){
    return {success:false,message:"Email not exists",data:null}
  }
  return {success:true,message:"Email data",data:result.rows[0]}
}