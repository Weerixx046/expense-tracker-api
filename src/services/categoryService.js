const crypto = require('crypto');
const categoriesRepo = require('../repositories/categoryRepository')

function createBadRequest(message){
    const error = new Error(message);
    error.statusCode = 400;
    return error;
}

function createNotFoundError(){
    const error = new Error("categories not found.");
    error.statusCode = 404;
    return error;
    
}

async function createCategory(user_id,payload){
    const {name,type} = payload;
    
    if(!['income','expense'].includes(type)){
        throw createBadRequest("type must be 'income' or 'expense'");
    }
    if (!name || typeof name !== 'string' || name.trim() === '') {
        throw createBadRequest('name is required');
    }

    const newCategory = {id : crypto.randomUUID(),name : name.trim(),type,user_id};

    return await categoriesRepo.createCategory(newCategory);
}

async function findAllCategories(user_id) {
    return await categoriesRepo.findAllCategories(user_id);
}

async function findCategoryById(id,user_id) {
    const rows = await categoriesRepo.findCategoryById(id,user_id);
    if(!rows){
        throw createNotFoundError();
    }
    return rows;
}

async function updateCategory(id,payload,user_id) {
    const {name,type} = payload

    if(!['income','expense'].includes(type)){
        throw createBadRequest("type must be 'income' or 'expense'");
    }
    if (!name || typeof name !== 'string' || name.trim() === '') {
        throw createBadRequest('name is required');
    }
    const updated =  await categoriesRepo.updateCategory({id,name,type,user_id});

    if(!updated){
        throw createNotFoundError();
    }
    return updated;
}

async function deleteCategory(id,user_id) {
    const deleteResult = await categoriesRepo.deleteCategory(id,user_id);
    if(!deleteResult){
        throw createNotFoundError();
    }
    return deleteResult;
}

module.exports  = {createCategory,findAllCategories,findCategoryById,updateCategory,deleteCategory}