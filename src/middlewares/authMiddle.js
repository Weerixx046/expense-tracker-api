const jwt =  require('jsonwebtoken')

function authenticateToken(req,res,next){
    const authHeader = req.headers.authorization;

    if(!authHeader || !authHeader.startsWith("Bearer ")){
        return res.status(401).json({message : "Access token is required."});
    }

    const token = authHeader.split(' ')[1];
    try{
        const decode = jwt.verify(token,process.env.JWT_SECRET);
        if (!decode.id) {
            return res.status(401).json({ message: 'Invalid token payload.' });
        }
        req.user = decode;
        next();

    }catch(error){
        return res.status(401).json({message : error.message});
    }
}

module.exports ={authenticateToken};