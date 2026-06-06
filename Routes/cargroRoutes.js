const express=require('express');
const router=express.Router();
const cargoController=require('../Controllers/cargoController');

router.post('/api/cargo',cargoController.addCargo);
router.get('/api/cargo',cargoController.getallCargo);
router.get('/api/getcargo/:id',cargoController.getCargobyid);
router.get(
    '/api/cargo/search/:name',
    cargoController.searchCargoByName
);






module.exports=router;