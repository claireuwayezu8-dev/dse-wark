//creating express server
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import {db} from './config/db.js';
import authRoutes from'./routes/authRoutes.js'
import itemRoutes from'./routes/itemRoutes.js'
const app =express();

//evn file config

dotenv.config();
//middleware
app.use(cors());
app.use(express.json());


//Test db connection
(async () => {
  try {
    const connection = await db.getConnection();
    console.log('Database connected successfully');
    connection.release();
  } catch (err) {
    console.error('Database connection failed:', err.message);
    process.exit(1);
  }
})();

//routes and endpoints
app.get('/',(req,res)=>{
    res.send("Welcome to DSE Backend API developed by DSE Team");
})
app.use('/api/auth',authRoutes)
app.use('/api/items', itemRoutes)


//app listening port
const PORT= process.env.PORT || 3000; 
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});