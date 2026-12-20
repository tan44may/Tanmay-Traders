const Investment = require('../models/Investment');

// @desc    Create a new investment (RD, FD, or STOCKS_SIP)
// @route   POST /api/investments
// @access  Public
const createInvestment = async (req, res) => {
  try {
    const {
      investmentType,
      accountNumber,
      investAmount,
      currentAmount,
      status,
      maturityAmount,
      maturityDate
    } = req.body;

    if (!investmentType || !accountNumber || investAmount === undefined || investAmount === '') {
      return res.status(400).json({
        success: false,
        message: 'Investment type, account number, and invested amount are required.'
      });
    }

    if (!['RD', 'FD', 'STOCKS_SIP'].includes(investmentType)) {
      return res.status(400).json({
        success: false,
        message: 'Investment type must be "RD", "FD", or "STOCKS_SIP".'
      });
    }

    const payload = {
      investmentType,
      accountNumber,
      investAmount: Number(investAmount),
      alertSent: false
    };

    if (investmentType === 'STOCKS_SIP') {
      if (currentAmount === undefined || currentAmount === '') {
        return res.status(400).json({
          success: false,
          message: 'Current amount is required for Stocks & SIP.'
        });
      }
      payload.currentAmount = Number(currentAmount);
      payload.status = ['Active', 'Paused', 'Closed'].includes(status) ? status : 'Active';
    } else {
      if (!maturityAmount || !maturityDate) {
        return res.status(400).json({
          success: false,
          message: 'Maturity amount and maturity date are required for RD and FD.'
        });
      }
      payload.maturityAmount = Number(maturityAmount);
      payload.maturityDate = new Date(maturityDate);
    }

    const newInvestment = new Investment(payload);
    const saved = await newInvestment.save();

    res.status(201).json({
      success: true,
      data: saved,
      message: 'Investment added successfully.'
    });
  } catch (error) {
    console.error('Error creating investment:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to add investment.',
      error: error.message
    });
  }
};

// @desc    Get all investments sorted by maturityDate ascending / createdAt descending
// @route   GET /api/investments
// @access  Public
const getAllInvestments = async (req, res) => {
  try {
    const { type } = req.query;
    const filter = {};
    if (type) {
      filter.investmentType = type;
    }

    const investments = await Investment.find(filter).sort({ maturityDate: 1, createdAt: -1 });

    res.status(200).json({
      success: true,
      count: investments.length,
      data: investments,
      message: 'Investments fetched successfully.'
    });
  } catch (error) {
    console.error('Error fetching investments:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch investments.',
      error: error.message
    });
  }
};

// @desc    Update an investment (e.g., update currentAmount or status for Stocks & SIP)
// @route   PUT /api/investments/:id
// @access  Public
const updateInvestment = async (req, res) => {
  try {
    const { id } = req.params;
    const { accountNumber, investAmount, currentAmount, status, maturityAmount, maturityDate } = req.body;

    const existing = await Investment.findById(id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Investment not found.'
      });
    }

    if (accountNumber !== undefined) existing.accountNumber = accountNumber;
    if (investAmount !== undefined) existing.investAmount = Number(investAmount);

    if (existing.investmentType === 'STOCKS_SIP') {
      if (currentAmount !== undefined) existing.currentAmount = Number(currentAmount);
      if (status !== undefined && ['Active', 'Paused', 'Closed'].includes(status)) {
        existing.status = status;
      }
    } else {
      if (maturityAmount !== undefined) existing.maturityAmount = Number(maturityAmount);
      if (maturityDate !== undefined) existing.maturityDate = new Date(maturityDate);
    }

    const updated = await existing.save();

    res.status(200).json({
      success: true,
      data: updated,
      message: 'Investment updated successfully.'
    });
  } catch (error) {
    console.error('Error updating investment:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update investment.',
      error: error.message
    });
  }
};

// @desc    Delete an investment
// @route   DELETE /api/investments/:id
// @access  Public
const deleteInvestment = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Investment.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Investment not found.'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Investment deleted successfully.'
    });
  } catch (error) {
    console.error('Error deleting investment:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete investment.',
      error: error.message
    });
  }
};

module.exports = {
  createInvestment,
  getAllInvestments,
  updateInvestment,
  deleteInvestment
};
