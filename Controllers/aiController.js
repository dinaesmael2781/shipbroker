const aiService=require('../Services/aiService');

exports.analyzeEmail=async (req,res)=>{
  try
  {
  const result=await aiService.analyzeEmail(req.params.id);
  res.json(result);
  }
  catch(err)
  {
    res.json( {
            success:false,
            message:err.message,
            data:null
        });
  }
}