const matchService=require('../Services/matchService');

exports.findMatchesForCargo = async (req, res) =>
{
    try
    {
        const match = await matchService.findMatchesForCargo(
            req.params.id
        );

        res.json(match);
    }
    catch (err)
    {
        res.json({
            success: false,
            message: err.message
        });
    }
};
exports.getMatchesByCargoId = async (req,res)=>
{
    try
    {
        const matches =
            await matchService.getMatchesByCargoId(
                req.params.id
            );

        res.json(matches);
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