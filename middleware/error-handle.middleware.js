module.exports =(err, req, res ,next)=>{
   console.log (`Error, [${req.method} , ${req.originalUrl}] : ${err.message}`,{
       stack:err.stack,
       user:req.user?.id,
       statusCode:err.statusCode

   })

   err.statusCode = err.statusCode || 500 ;
   err.status = err.status || 'error';

    if(process.env.NODE_ENV === 'development'){
          return res.status(err.statusCode).json({
        status:err.status,
        error:err,
        message:err.message,
        stack:err.stack
    })
    }

    if(process.env.NODE_ENV === 'production'){
if(err.isOperational){
    return res.status(err.statusCode).json({
        status:err.status,
        message:err.message
    })
}
else{
    console.log('Unexpected Error ||', err);
    
     return res.status(err.statusCode).json({
        status:err.status,
        message:'Something went wrong'
    })
}
}
  

}