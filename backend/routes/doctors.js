const router=require('express').Router(),Doctor=require('../models/Doctor'),auth=require('../middleware/authGuard'),authorize=require('../middleware/authorize');const NodeCache=require('node-cache');
const cache=new NodeCache({stdTTL:60});
const key='doctors:all';
let generation=0;
router.get('/',async(req,res)=>{
 const cached=cache.get(key);
 if(cached!==undefined){res.set('X-Cache','HIT');return res.json(cached);}
 const version=generation;
 const data={success:true,doctors:await Doctor.find().sort({name:1}).lean()};
 if(version===generation)cache.set(key,data);
 res.set('X-Cache','MISS');res.json(data);
});router.patch('/:id',auth,authorize('doctor'),async(req,res)=>{if(typeof req.body?.isAvailable!=='boolean')return res.status(400).json({success:false,message:'isAvailable must be Boolean'});const doctor=await Doctor.findByIdAndUpdate(req.params.id,{isAvailable:req.body.isAvailable},{new:true,runValidators:true});if(!doctor)return res.status(404).json({success:false,message:'Doctor not found'});generation++;cache.del(key);res.json({success:true,doctor});});module.exports=router;