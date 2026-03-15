

const errorhandle = async( err,req,res, next)=>{
const statuscode = res.statuscode || 500;
res.status(statuscode);
res.json({
    message: err.message
})
}
export default errorhandle;