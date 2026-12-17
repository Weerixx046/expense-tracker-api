const authRepo = require('../repositories/authRepository');
const crypto = require('crypto')
const bcrypt = require('bcrypt');

const jwt = require('jsonwebtoken')
require('dotenv').config();
const secret = process.env.JWT_SECRET;
const expire = process.env.JWT_EXPIRES_IN;


function createError(message, statusCode) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}


async function findUserByEmail(email) {
    const result = await authRepo.findUserByEmail(email);
    if(!result)return false;
    return true;
}
async function register(payload) {
    const {name,email,plain_password} = payload;

    if((!name || name.trim() === '')) throw createError("Name must not be  empty.",400);
    if(!email ||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw createError("Incorrect Format Email",400);
    if((!plain_password)) throw createError("Pasword must not be empty.",400);
    if((plain_password.length < 6)) throw createError("Password must longer than 6.",400);
    if(await findUserByEmail(email)) throw createError("Email already exists",409)

    const password_hash = await bcrypt.hash(plain_password,10);
    const id = crypto.randomUUID();

    return  await authRepo.register(id,name,email,password_hash);
}
async function login({email,plain_password}) {
    if(!email || !plain_password) throw createError('Email and password are required.',400);

    const user = await authRepo.findUserByEmail(email);
    if(!user) throw createError("Invalid Email or Password");
    
    const isMatch = await bcrypt.compare(plain_password,user.password_hash);
    if(!isMatch) throw createError('Invalid email or password.', 401);

    const token = jwt.sign({id : user.id,name : user.name,email : user.email},process.env.JWT_SECRET,{expiresIn : process.env.JWT_EXPIRES_IN || '7d'});
    // json web token struct is (payload,secretkey,option like time to expire)
    return {
        token,
        user:{
            id  : user.id,
            name : user.name,
            email : user.email,
        }
    };
}

async function getMe(id) {
    const result = await authRepo.findUserById(id);
    if (!result) {
        throw createError('User not found.', 404);
    }
    return result;
}
module.exports = {register,login,getMe}