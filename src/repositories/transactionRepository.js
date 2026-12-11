const pool = require('../config/db');

async function createTransaction({id,type,amount,description,transaction_date,category_id}) {
    const sql = `
    INSERT INTO transactions (id,type,amount,description,transaction_date,category_id)
    VALUES(?,?,?,?,?,?)`;
    await pool.query(sql,[id,type,amount,description || null,transaction_date,category_id || null]);
    return {id,type,amount,description:description || null,transaction_date,category_id : category_id || null};
}

async function findAllTransactions(){
    const sql = `
    SELECT tr.id, tr.type,tr.amount,tr.description,tr.transaction_date,cat.id AS category_id,cat.name AS category_name
    ,tr.created_at FROM transactions AS tr
    LEFT JOIN categories as cat ON cat.id = tr.category_id
    ORDER BY tr.transaction_date DESC,tr.created_at DESC`;
    const [rows] = await pool.query(sql);
    return rows;
}

async function getTransactionById(id) {
    const sql = `SELECT tr.id, tr.type,tr.amount,tr.description,tr.transaction_date,cat.id AS category_id,cat.name AS category_name
                ,tr.created_at FROM transactions AS tr
                LEFT JOIN categories as cat ON cat.id = tr.category_id WHERE tr.id = ?`;
    const [transaction] = await pool.query(sql,[id]);
    return transaction[0];
}

async function updateTransaction({id,type,amount,description,transaction_date,category_id}) {
    const  sql = `UPDATE transactions
                    SET type = ?, amount = ?, description = ?,transaction_date = ?,category_id= ?
                    WHERE id = ?`;
    const [result]   = await pool.query(sql,[type,amount,description,transaction_date,category_id,id]);
    
    if(result.affectedRows === 0 ){
        return null;
    }
    return {id,type,amount,description:description || null,transaction_date,category_id};
}
async function deleteTransaction(id) {
    const sql = `DELETE FROM transactions WHERE id = ?`;
    const [row] = await pool.query(sql,[id])

    if(row.affectedRows === 0)return false;
    return true;
}
module.exports ={createTransaction,findAllTransactions,getTransactionById,updateTransaction,deleteTransaction}