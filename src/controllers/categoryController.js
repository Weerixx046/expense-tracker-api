const categoryService = require('../services/categoryService')

async function createCategory(req,res){
    try{
        const user_id = req.user.id;
        const result = await categoryService.createCategory(user_id,req.body);
        res.status(201).json({data : result});
    }catch(error){
        res.status(error.statusCode || 500).json({message : error.message})
    }
}

async function findAllCategories(req,res){
    try{
        const user_id = req.user.id;
        const rows = await categoryService.findAllCategories(user_id);
        res.status(200).json({data : rows});
    }catch(error){
        res.status(error.statusCode || 500).json({message : error.message})
    }
}

async function findCategoryById(req,res) {
    try{
        const user_id = req.user.id;
        const row = await categoryService.findCategoryById(req.params.id,user_id);
        res.status(200).json({data : row});
    }catch(error){
        res.status(error.statusCode || 500).json({message : error.message});
    }
}

async function updateCategory(req,res){
    try{
        const result = await categoryService.updateCategory(req.params.id,req.body,req.user.id);
        res.status(200).json({data : result});
    }catch(error){
        res.status( error.statusCode || 500).json({message : error.message});
    }
}
async function deleteCategory(req,res){
    try{
        const result = await categoryService.deleteCategory(req.params.id,req.user.id);
        res.status(200).json({data : result});
    }catch(error){
        res.status( error.statusCode || 500).json({message : error.message});
    }
}


module.exports = {createCategory,findAllCategories,findCategoryById,updateCategory,deleteCategory}