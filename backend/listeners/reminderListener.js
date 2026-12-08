const events=require('../events/appointmentEvents');
events.on('appointment-booked',async({appointmentNo,doctorName,date,timeSlot})=>{
 try{
  console.log('[REMINDER] start '+new Date().toISOString()+' '+appointmentNo);
  await new Promise(resolve=>setTimeout(resolve,2000));
  console.log('[REMINDER] done '+new Date().toISOString()+' '+appointmentNo+' | Simulated SMS: '+doctorName+' '+new Date(date).toISOString().slice(0,10)+' '+timeSlot);
 }catch(err){console.error('[REMINDER] error',err.message);}
});
