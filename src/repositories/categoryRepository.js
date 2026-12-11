const pool = require('../config/db');

async function findAllCategories() {
    const sql  = `SELECT id,name,type,created_at FROM categories ORDER BY created_at DESC`
    const [rows] = await pool.query(sql)
    return rows
}

async function createCategory({id,name,type}) {
    const sql = `INSERT INTO categories(id,name,type) 
                VALUES(?,?,?)`
    const result = await pool.query(sql,[id,name,type])
    return {id,name,type}
}

async function findCategoryById(id) {
    const sql = `SELECT id,name,type,created_at FROM categories WHERE id = ? `;
    const [result] = await pool.query(sql,[id])
    return result[0]
}

async function deleteCategory(id) {
    const sql = `DELETE FROM categories WHERE id = ?`;
    const [result] = await pool.query(sql,[id]);
    if(result.affectedRows === 0 ){
        return false;
    }
    return true;
}

async function updateCategory({id,name,type}) {
    const [result] = await pool.query(`UPDATE  categories SET name = ?,type = ? WHERE id = ?`,[name,type,id])

    if(result.affectedRows === 0)return false;
    return true;
}

module.exports = {createCategory,findAllCategories,findCategoryById,deleteCategory,updateCategory}