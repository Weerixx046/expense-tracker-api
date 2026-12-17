const pool = require('../config/db');

async function findAllCategories(user_id) {
    const sql  = `SELECT id,name,type,user_id,created_at FROM categories WHERE user_id = ? ORDER BY created_at DESC`
    const [rows] = await pool.query(sql,[user_id])
    return rows
}

async function createCategory({id,name ,type,user_id}) {
    const sql = `INSERT INTO categories(id,name,type,user_id) 
                VALUES(?,?,?,?)`
    const result = await pool.query(sql,[id,name,type,user_id])
    return {id,name,type,user_id}
}

async function findCategoryById(id,user_id) {
    const sql = `SELECT id,name,type,user_id,created_at FROM categories WHERE id = ? AND user_id = ? `;
    const [result] = await pool.query(sql,[id,user_id])
    return result[0]
}

async function deleteCategory(id,user_id) {
    const sql = `DELETE FROM categories WHERE  user_id = ? AND id = ?`;
    const [result] = await pool.query(sql,[user_id,id]);
    if(result.affectedRows === 0 ){
        return false;
    }
    return true;
}

async function updateCategory({id,name,type,user_id}) {
    const [result] = await pool.query(`UPDATE  categories SET name = ?,type = ? WHERE id = ? AND user_id = ?`,[name,type,id,user_id])

    if(result.affectedRows === 0)return false;
    return true;
}

module.exports = {createCategory,findAllCategories,findCategoryById,deleteCategory,updateCategory}