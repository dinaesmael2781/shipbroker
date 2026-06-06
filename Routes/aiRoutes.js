// Routes/aiRoutes.js
const express=require('express');
const router=express.Router();
const aiController=require('../Controllers/aiController');

router.post('/api/email/analyze/:id',aiController.analyzeEmail);

module.exports=router;