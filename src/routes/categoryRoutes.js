const express = require('express')
const router = express.Router();

const categoryController = require('../controllers/categoryController')
router.post('/',categoryController.createCategory);

router.get('/',categoryController.findAllCategories);

router.get('/:id',categoryController.findCategoryById);

router.put('/:id',categoryController.updateCategory);

router.delete('/:id',categoryController.deleteCategory);

module.exports = router;

