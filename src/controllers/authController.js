const authService = require('../services/authService');

async function register(req,res) {
    try{
        const result  =  await authService.register(req.body);
        res.status(201).json({user : result});
    }catch(error){
        res.status(error.statusCode || 500).json({message : error.message});
    }
}

async function login(req,res) {
    try{
        const result = await authService.login(req.body);
        res.status(200).json(result);
    }catch(error){
        res.status(error.statusCode || 500).json({message : error.message});
    }
}
 async function getMe(req,res){
    try{
        const result = await authService.getMe(req.user.id);
        res.status(200).json(result);
    }catch(error){
        res.status(error.statusCode || 500).json({message : error.message});
    }
}
module.exports = {register,login,getMe}