const emailService=require('../Services/emailService');

exports.addemail=async (req,res)=>
{
const {sender_email,subject,email_body}=req.body;
try
{
  const email=await emailService.addemail(sender_email,subject,email_body);

  res.json(email);

}
catch(err)
{
  res.json({ success:false,
        message:err.message,
        data:null});
}
}
exports.getallemails=async (req,res)=>
{
try
{
  const emails=await emailService.getallemails();
  res.json(emails);

}
catch(err)
{
    res.json({ success:false,
        message:err.message,
        data:null});
}
}
exports.getemailbyid=async (req,res)=>{
  try
  {
  const email= await emailService.getemailbyid(req.params.id);

  res.json(email);
  }
  catch(err)
  {
    res.json({ success:false,
        message:err.message,
        data:null});
  }
}