const vesselService=require('../Services/vesselService');

exports.addVessel=async (req,res)=>
{
const {vessel_name,capacity,open_port,available_from,email_id}=req.body;
try
{
  const vessel=await vesselService.addVessel(vessel_name,capacity,open_port,available_from,email_id);
  if(vessel.success===false)
  {
return res.json(vessel);
  }
  res.json({success: true,message:"vessel inserted",data:vessel});

}
catch(err)
{
  res.json({success: false,message:err.message});
}
}
exports.getallVessel=async (req,res)=>
{
try
{
  const vessels=await vesselService.getallVessel();
  res.json({success:true,message:"all vessels data",data:vessels});

}
catch(err)
{
  res.json({success:false,message:err.message});
}
}
exports.getVesselbyid=async (req,res)=>{
  try
  {
  const vessel= await vesselService.getVesselbyid(req.params.id);

  res.json(vessel);
  }
  catch(err)
  {
    res.json({success:false,message:err.message})
  }
}