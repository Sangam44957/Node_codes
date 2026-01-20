export default function authentication(req,res,next){
    
    if(req.query.admin === "true"){
        next()
    }else{
        res.send("You are not authenticated");
    }
};