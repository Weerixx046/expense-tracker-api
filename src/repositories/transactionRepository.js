const pool = require('../config/db');

async function createTransaction({id,type,amount,description,transaction_date,user_id,category_id}) {
    const sql = `
    INSERT INTO transactions (id,type,amount,description,transaction_date,category_id,user_id)
    VALUES(?,?,?,?,?,?,?)`;
    await pool.query(sql,[id,type,amount,description || null,transaction_date,category_id || null,user_id]);
    return {id,type,amount,description:description || null,transaction_date,user_id,category_id : category_id || null};
}

async function findAllTransactions(user_id){
    const sql = `
    SELECT tr.id, tr.type,tr.amount,tr.description,tr.transaction_date,tr.user_id,cat.id AS category_id,cat.name AS category_name
    ,tr.created_at FROM transactions AS tr
    LEFT JOIN categories as cat ON cat.id = tr.category_id
    WHERE tr.user_id = ?
    ORDER BY tr.transaction_date DESC,tr.created_at DESC`;
    const [rows] = await pool.query(sql,[user_id]);
    return rows;
}

async function getTransactionById(id,user_id) {
    const sql = `SELECT tr.id, tr.type,tr.amount,tr.description,tr.transaction_date,cat.id AS category_id,cat.name AS category_name
                ,tr.created_at FROM transactions AS tr
                LEFT JOIN categories as cat ON cat.id = tr.category_id WHERE tr.id = ? AND tr.user_id = ?`;
    const [transaction] = await pool.query(sql,[id,user_id]);
    return transaction[0];
}

async function updateTransaction({id,type,amount,description,transaction_date,user_id,category_id}) {
    const  sql = `UPDATE transactions
                    SET type = ?, amount = ?, description = ?,transaction_date = ?,category_id= ?
                    WHERE id = ? AND user_id = ?`;
    const [result]   = await pool.query(sql,[type,amount,description,transaction_date,category_id,id,user_id]);
    
    if(result.affectedRows === 0 ){
        return null;
    }
    return {id,type,amount,description:description || null,transaction_date,user_id,category_id};
}
async function deleteTransaction(id,user_id) {
    const sql = `DELETE FROM transactions WHERE id = ? AND user_id = ?`;
    const [row] = await pool.query(sql,[id,user_id])

    if(row.affectedRows === 0)return false;
    return true;
}

async function searchTransactions({ type, category_id, start_date, end_date, limit, offset },user_id) {
  const conditions = [];
  const params = [];

  if (type) {
    conditions.push('t.type = ?');
    params.push(type);
  }
  if (category_id) {
    conditions.push('t.category_id = ?');
    params.push(category_id);
  }
  if (start_date) {
    conditions.push('t.transaction_date >= ?');
    params.push(start_date);
  }
  if (end_date) {
    conditions.push('t.transaction_date <= ?');
    params.push(end_date);
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')} ` : '';

  const dataSql = `
    SELECT t.id, t.type, t.amount, t.description, t.transaction_date,
           t.user_id,t.category_id, cat.name AS category_name, t.created_at
    FROM transactions AS t
    LEFT JOIN categories AS cat ON cat.id = t.category_id
    ${whereClause} AND t.user_id = ?
    ORDER BY t.transaction_date DESC, t.created_at DESC
    LIMIT ? OFFSET ?
  `;
  const [rows] = await pool.query(dataSql, [...params, user_id,limit, offset]);
  
  const countSql = `SELECT COUNT(*) AS total FROM transactions AS t ${whereClause}`;
  const [countRows] = await pool.query(countSql, params);

  return { rows, total: countRows[0].total };
}

async function monthlySummary(mounth,year,user_id) {
    const sql = `SELECT
                  COALESCE(SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END), 0) AS total_income,
                  COALESCE(SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END), 0) AS total_expense
                  FROM transactions
                  WHERE user_id = ? AND MONTH(transaction_date) = ? AND YEAR(transaction_date) = ?`;
    const [rows] = await pool.query(sql,[user_id,mounth,year]);
    return rows[0]
}
module.exports ={createTransaction,findAllTransactions,getTransactionById,updateTransaction,deleteTransaction,searchTransactions,monthlySummary}