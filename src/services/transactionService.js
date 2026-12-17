const crypto = require('crypto');
const transactionRepo = require('../repositories/transactionRepository');
const categoriesRepo= require('../repositories/categoryRepository');
function createBadRequestError(message){
    const error = new Error(message)
    error.statusCode = 400;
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

async function loadCategoryById(id,user_id){
    return await categoriesRepo.findCategoryById(id,user_id);
}

async function createTransaction(payload,user_id){
    const {type,amount,description,transaction_date,category_id} = payload;
    const category = await loadCategoryById(category_id,user_id);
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
        id: crypto.randomUUID(),type,amount,description,transaction_date,user_id,category_id
    };
    return await transactionRepo.createTransaction(newTransaction);
}

async function getAllTransactions(user_id) {
    return await transactionRepo.findAllTransactions(user_id);
}

async function getTransactionById(id,user_id) {
    const row = await transactionRepo.getTransactionById(id,user_id);
    if(!row) throw createNotFoundTransactionError();
    return row;
}

async function updateTransaction(id,payload,user_id) {
    const {type,amount,description,transaction_date,category_id} = payload;
    const category = await loadCategoryById(category_id,user_id);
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
        id,type,amount,description,transaction_date,user_id,category_id
    })

    if(!updated){
        throw createNotFoundTransactionError();
        
    }
    return updated;
}

async function deleteTransaction(id,user_id) {
    const deleteResult = await transactionRepo.deleteTransaction(id,user_id);
    if(!deleteResult){
        throw createNotFoundTransactionError();
    }
    return deleteResult;
}

async function searchTransactions(query,user_id) {
    const { type, category_id, start_date, end_date } = query;
    const page = Math.max(1, parseInt(query.page, 10) || 1);
    const limit = Math.max(1, Math.min(100, parseInt(query.limit, 10) || 10));
    const offset = (page - 1) * limit;

    if (type && !['income', 'expense'].includes(type)) {
        throw createBadRequestError("type must be 'income' or 'expense'");
    }
    if( (start_date && !/^\d{4}-\d{2}-\d{2}$/.test(start_date)) && ((end_date && !/^\d{4}-\d{2}-\d{2}$/.test(end_date)))){
        throw createBadRequestError('date must be in YYYY-MM-DD format');
    }
    const {rows,total} = await transactionRepo.searchTransactions({type,category_id,start_date,end_date,limit,offset},user_id);
    const totalPages = Math.ceil(total / limit);
    return {
        data: rows,
        pagination: { page, limit, total, totalPages }
    };
}
async function monthySummary(query,user_id) {
    let {month,year} = query;
    var today = new Date();

    if(!month) month =  String(today.getMonth() + 1).padStart(2, '0');
    if(!year) year = String(today.getFullYear());
    
    if(Number(month) <=0 || Number(month)>12)throw createBadRequestError("Month must in 01 - 12 ")
    if(!/^\d{4}$/.test(year)) throw createBadRequestError("Year must be yyyy");
    if(month.length <2) month = '0'+ month;

    const row = await transactionRepo.monthlySummary(month, year,user_id);
    const total_income = Number(row.total_income);
    const total_expense = Number(row.total_expense);

    return {
        month,
        year,
        total_income,
        total_expense,
        balance: total_income - total_expense
    };
}
module.exports = {createTransaction,getAllTransactions,getTransactionById,updateTransaction,deleteTransaction,searchTransactions,monthySummary};