const mongoose = require('mongoose');

const investmentSchema = new mongoose.Schema({
  investmentType: {
    type: String,
    required: true,
    enum: ['RD', 'FD', 'STOCKS_SIP']
  },
  accountNumber: {
    type: String,
    required: true
  },
  investAmount: {
    type: Number,
    required: true
  },
  currentAmount: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['Active', 'Paused', 'Closed'],
    default: 'Active'
  },
  maturityAmount: {
    type: Number,
    required: false
  },
  maturityDate: {
    type: Date,
    required: false
  },
  alertSent: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

module.exports = mongoose.model('Investment', investmentSchema, 'Investments');
