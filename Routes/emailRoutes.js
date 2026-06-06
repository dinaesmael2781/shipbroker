const express=require('express');
const router=express.Router();
const emailController=require('../Controllers/emailController');

router.post('/api/email',emailController.addemail);
router.get('/api/email',emailController.getallemails);
router.get('/api/getemail/:id',emailController.getemailbyid);







module.exports=router;