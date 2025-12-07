 const express =require('express');
 const app= express();
 const authRoute =require('./router/authRoute');
 const databaseconnect =require('./config/databaseConfig');

 databaseconnect();  

 app.use(express.json());

 app.use('/api/auth/',authRoute);
 
 app.use('/',(req,res)=>{
    res.status(200).json({data:'JWTauth server --updated'});
 })

 module.exports =app;