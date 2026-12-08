require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
app.get('/api/v1/health', (req,res) => res.json({success:true,message:'MediSlot API ready'}));
app.listen(process.env.PORT || 5000, () => console.log('MediSlot API listening on port ' + (process.env.PORT || 5000)));
