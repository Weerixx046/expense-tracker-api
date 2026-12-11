const pool = require('../config/db');

async function createTransaction({id,type,amount,description,transaction_date}) {
    const sql = `
    INSERT INTO transactions (id,type,amount,description,transaction_date)
    VALUES(?,?,?,?,?)`;
    await pool.query(sql,[id,type,amount,description || null,transaction_date]);
    return {id,type,amount,description:description || null,transaction_date};
}

async function findAllTransactions(){
    const sql = `
    SELECT id, type,amount,description,transaction_date,created_at FROM transactions
    ORDER BY transaction_date DESC,created_at DESC`;
    const [rows] = await pool.query(sql);
    return rows;
}

async function getTransactionById(id) {
    const sql = `SELECT id, type,amount,description,transaction_date,created_at  FROM transactions WHERE id = ?`;
    const [transaction] = await pool.query(sql,[id]);
    return transaction[0];
}

async function updateTransaction({id,type,amount,description,transaction_date}) {
    const  sql = `UPDATE transactions
                    SET type = ?, amount = ?, description = ?,transaction_date = ?
                    WHERE id = ?`;
    const [result]   = await pool.query(sql,[type,amount,description,transaction_date,id]);
    
    if(result.affectedRows === 0 ){
        return null;
    }
    return {id,type,amount,description:description || null,transaction_date};
}
async function deleteTransaction(id) {
    const sql = `DELETE FROM transactions WHERE id = ?`;
    const [row] = await pool.query(sql,[id])

    if(row.affectedRows === 0)return false;
    return true;
}
module.exports ={createTransaction,findAllTransactions,getTransactionById,updateTransaction,deleteTransaction}