const transactionService = require('../services/transactionService');

async function createTransaction(req,res) {
    try{
        const result = await transactionService.createTransaction(req.body,req.user.id);
        res.status(201).json({data : result})
    }catch(error){
        res.status(error.statusCode || 500).json({message : error.message});
    }
    
}

async function getAllTransactions(req,res){
    try{
        const transactions = await transactionService.getAllTransactions(req.user.id);
        res.status(200).json({data : transactions});
    }catch(error){
        res.status(error.statusCode || 500).json({message : error.message})
    }
    
}

async function getTransactionById(req,res) {    
    try{
        const {id} = req.params;
        const transaction = await transactionService.getTransactionById(id,req.user.id);

        res.status(200).json({data : transaction});

    }catch(error){
        res.status(error.statusCode || 500).json({message : error.message})
    }
}

async function  updateTransaction(req,res) {
    try{
        const {id} = req.params;
        const payload  = req.body;

        const result  = await transactionService.updateTransaction(id,payload,req.user.id);
        res.status(200).json({data : result})
    }catch(error){
        res.status(error.statusCode || 500).json({ message: error.message });
    }

    
}

async function deleteTransaction(req,res) {
    try{
        const {id} = req.params;
        const  result = await transactionService.deleteTransaction(id,req.user.id);
        res.status(200).json({message : `Delete transaction id : ${id} Success`})
    }catch(error){
            res.status(error.statusCode || 500).json({message : error.message})
    }
    

}

async function searchTransactions(req,res) {
    try{
        const result = await transactionService.searchTransactions(req.query,req.user.id);
        res.status(200).json({data : result.data,pagination : result.pagination});
  
    }catch(error){
        res.status(error.statusCode || 500).json({message:error.message});
    }
}

async function monthySummary(req,res){
    try{
        const result = await transactionService.monthySummary(req.query,req.user.id);
        res.status(200).json({data:result});
    }catch(error){
        res.status(error.statusCode || 500).json({message : error.message});
    }
}
module.exports = {createTransaction,getAllTransactions,getTransactionById,updateTransaction,deleteTransaction,searchTransactions,monthySummary}