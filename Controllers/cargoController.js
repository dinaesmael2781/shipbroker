const cargoService=require('../Services/cargoService');

exports.addCargo=async (req,res)=>
{
const {cargo_name,quantity,load_port,discharge_port,laycan_from,laycan_to,email_id}=req.body;
try
{
  const cargo=await cargoService.addCargo(cargo_name,quantity,load_port,discharge_port,laycan_from,laycan_to,email_id);
  if(cargo.success===false)
  {
return res.json(cargo);
  }
  res.json({success: true,message:"cargo inserted",data:cargo});

}
catch(err)
{
  res.json({success: false,message:err.message});
}
}
exports.getallCargo=async (req,res)=>
{
try
{
  const cargoes=await cargoService.getallCargo();
  res.json({success:true,message:"all cargoes data",data:cargoes});

}
catch(err)
{
  res.json({success:false,message:err.message});
}
}
exports.getCargobyid=async (req,res)=>{
  try
  {
  const cargo= await cargoService.getCargobyid(req.params.id);

  res.json(cargo);
  }
  catch(err)
  {
    res.json({success:false,message:err.message})
  }
}
exports.searchCargoByName=async (req,res)=>
{
  try
    {
        const cargoes =
            await cargoService.searchCargoByName(
                req.params.name
            );

        res.json(cargoes);
    }
    catch(err)
    {
        res.json({
            success:false,
            message:err.message,
            data:null
        });
    }
}