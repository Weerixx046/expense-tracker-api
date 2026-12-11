const crypto = require('crypto');
const transactionRepo = require('../repositories/transactionRepository');

function createBadRequestError(message){
    const error = new Error(message)
    error.stutusCode = 400;
    return error;
}

async function createTransaction(payload){
    const {type,amount,description,transaction_date} = payload;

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
        id: crypto.randomUUID(),type,amount,description,transaction_date
    };
    return transactionRepo.createTransaction(newTransaction);
}
async function getAllTransactions() {
    return transactionRepo.findAllTransactions();
}

async function getTransactionById(id) {
    return transactionRepo.getTransactionById(id);    
}

async function updateTransaction(id,payload) {
    const {type,amount,description,transaction_date} = payload;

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
        id,type,amount,description,transaction_date
    })

    if(!updated){
        const error = new Error('Transaction not found');
        error.statusCode = 404;
        throw error;
        
    }
    return updated;
}

async function deleteTransaction(id) {
    const deleteResult = await transactionRepo.deleteTransaction(id);
    if(!deleteResult){
        const error = new Error('Transaction not found.');
        error.statusCode = 404;
        throw error;
    }
    return deleteResult;
}
module.exports = {createTransaction,getAllTransactions,getTransactionById,updateTransaction,deleteTransaction};