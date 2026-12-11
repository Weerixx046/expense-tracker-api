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

async function createCategory(payload){
    const {name,type} = payload;
    
    if(!['income','expense'].includes(type)){
        throw createBadRequest("type must be 'income' or 'expense'");
    }
    if (!name || typeof name !== 'string' || name.trim() === '') {
        throw createBadRequest('name is required');
    }

    const newCategory = {id : crypto.randomUUID(),name,type};

    return await categoriesRepo.createCategory(newCategory);
}

async function findAllCategories() {
    return await categoriesRepo.findAllCategories();
}

async function findCategoryById(id) {
    const rows = await categoriesRepo.findCategoryById(id);
    if(!rows){
        throw createNotFoundError();
    }
    return rows;
}

async function updateCategory(id,payload) {
    const {name,type} = payload

    if(!['income','expense'].includes(type)){
        throw createBadRequest("type must be 'income' or 'expense'");
    }
    if (!name || typeof name !== 'string' || name.trim() === '') {
        throw createBadRequest('name is required');
    }
    const updated =  await categoriesRepo.updateCategory({id,name,type});

    if(!updated){
        throw createNotFoundError();
    }
    return updated;
}

async function deleteCategory(id) {
    const deleteResult = await categoriesRepo.deleteCategory(id);
    if(!deleteResult){
        throw createNotFoundError();
    }
    return deleteResult;
}

module.exports  = {createCategory,findAllCategories,findCategoryById,updateCategory,deleteCategory}