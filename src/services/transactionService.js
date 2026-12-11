const crypto = require('crypto');
const transactionRepo = require('../repositories/transactionRepository');
const categoriesRepo= require('../repositories/categoryRepository');
function createBadRequestError(message){
    const error = new Error(message)
    error.stutusCode = 400;
    return error;
}
function createNotFoundTransactionError(){
    const error = new Error("transaction not found.");
    error.statusCode = 404;
    return error;
}

function createNotFoundCategoryError(){
    const error = new Error("category not found.");
    error.statusCode = 404;
    return error;
}

async function loadCategoryById(id){
    return await categoriesRepo.findCategoryById(id);
}

async function createTransaction(payload){
    const {type,amount,description,transaction_date,category_id} = payload;
    const category = await loadCategoryById(category_id);
    if(category_id){
        if(!category){
            throw createNotFoundCategoryError();
        }
        if(category.type !== type){
            throw createBadRequestError("type must  match with category")
        }
    }
    if(!['income','expense'].includes(type)){
        throw createBadRequestError("type must be 'income' or 'expense'");

    }
    if(typeof amount !== 'number' || Number.isNaN(amount) || amount <= 0){
        throw createBadRequestError('amount must be a number greater than 0');
    }
    if(!transaction_date || !/^\d{4}-\d{2}-\d{2}$/.test(transaction_date)){
        throw createBadRequestError('transaction_date must be in YYYY-MM-DD format');
    }
    const newTransaction = {
        id: crypto.randomUUID(),type,amount,description,transaction_date,category_id
    };
    return await transactionRepo.createTransaction(newTransaction);
}

async function getAllTransactions() {
    return await transactionRepo.findAllTransactions();
}

async function getTransactionById(id) {
    return await transactionRepo.getTransactionById(id);    
}

async function updateTransaction(id,payload) {
    const {type,amount,description,transaction_date,category_id} = payload;
    const category = await loadCategoryById(category_id);
    if(category_id){
        if(!category){
            throw createNotFoundCategoryError();
        }
        if(category.type !== type){
            throw createBadRequestError("type must  match with category")
        }
    }
    if(!['income','expense'].includes(type)){
        throw createBadRequestError("type must be 'income' or 'expense'");

    }
    if(typeof amount !== 'number' || Number.isNaN(amount) || amount <= 0){
        throw createBadRequestError('amount must be a number greater than 0');
    }
    if(!transaction_date || !/^\d{4}-\d{2}-\d{2}$/.test(transaction_date)){
        throw createBadRequestError('transaction_date must be in YYYY-MM-DD format');
    }

    const  updated = await transactionRepo.updateTransaction({
        id,type,amount,description,transaction_date,category_id
    })

    if(!updated){
        throw createNotFoundTransactionError();
        
    }
    return updated;
}

async function deleteTransaction(id) {
    const deleteResult = await transactionRepo.deleteTransaction(id);
    if(!deleteResult){
        throw createNotFoundTransactionError();
    }
    return deleteResult;
}
module.exports = {createTransaction,getAllTransactions,getTransactionById,updateTransaction,deleteTransaction};