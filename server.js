const express=require('express')
const app=express();
app.use(express.json());
const path = require('path');
const port=3000;

const pool = require('./database');
app.use(express.static('Views'));
pool.query('SELECT NOW()')
    .then(result => {
        console.log('Database Connected');
        console.log(result.rows);
    })
    .catch(err => {
        console.log(err.message);
    });
///استيراد الرواتس    
const cargoRoutes=require('./Routes/cargroRoutes');
app.use(cargoRoutes);   
const vesselRoutes = require('./Routes/vesselRoutes');
app.use(vesselRoutes);   
const matchRoutes=require('./Routes/matchRoutes');
app.use(matchRoutes);
const emailRoutes=require('./Routes/emailRoutes');
app.use(emailRoutes);
const aiRoutes=require('./Routes/aiRoutes');
app.use(aiRoutes);
app.get('/matches',(req,res)=>
{
    res.sendFile(
        path.join(
            __dirname,
            'Views',
            'matches.html'
        )
    );
});
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});