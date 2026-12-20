const express = require('express');
const router = express.Router();
const { 
  createInvestment, 
  getAllInvestments, 
  updateInvestment,
  deleteInvestment
} = require('../controllers/investmentController');

// Route to get all investments (with optional ?type=RD, ?type=FD, or ?type=STOCKS_SIP query param)
router.get('/', getAllInvestments);

// Route to create a new investment
router.post('/', createInvestment);

// Route to update an investment
router.put('/:id', updateInvestment);

// Route to delete an investment
router.delete('/:id', deleteInvestment);

module.exports = router;
