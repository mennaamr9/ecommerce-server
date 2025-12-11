const catchAsync = require("../utillities/catch-async.utils")

module.exports = catchAsync((model)=>async(req , res , next)=>{
       const page = parseInt(req.query.page) || 1;
       const limit = parsInt(req.query.limit) || 10;
       const skip = (page -1 ) * limit;
       const sortBy = req.query.order === 'desc' ? -1 : 1;
       const [results , total] = await Promise.all([
        model.find().sort({[sortBY]:order}).skip(skip).limit(limit),
        model.countDocuments()
       ]);

res.paginateResult ={
  page,
  limit,
  totalPages:Math.ceil(total/limit),
  totalResult :total,
  results
}   
next()    
})