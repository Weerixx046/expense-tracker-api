const express = require('express');
const router = express.Router();
const transactionController = require('../controllers/transactionController');
const authMiddleware = require('../middlewares/authMiddle')

router.use(authMiddleware.authenticateToken);

router.post('/',transactionController.createTransaction);
router.get('/',transactionController.getAllTransactions);

//for search and filter by parameters
router.get('/search/',transactionController.searchTransactions);

//for monthy summy 
router.get('/summary',transactionController.monthySummary)
router.get('/:id',transactionController.getTransactionById);
router.put('/:id',transactionController.updateTransaction);
router.delete('/:id',transactionController.deleteTransaction);

module.exports = router;