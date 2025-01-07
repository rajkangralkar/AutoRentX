const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  car: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'cars', 
    required: true 
  },
  user: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'users', 
    required: true 
  },
  bookedTimeSlots: {
    from: { type: String, required: true },
    to: { type: String, required: true }
  },
  totalHours: { 
    type: Number, 
    required: true, 
    min: [0, 'Total hours must be a positive number'] 
  },
  totalAmount: { 
    type: Number, 
    required: true, 
    min: [0, 'Total amount must be a positive number'] 
  },
  transactionId: { 
    type: String, 
    required: true 
  },
  driverRequired: { 
    type: Boolean, 
    default: false 
  }
}, 
{
  timestamps: true
});

bookingSchema.index({ car: 1, user: 1 }); // Indexing for faster queries on car and user fields

const bookingModel = mongoose.model('bookings', bookingSchema);

module.exports = bookingModel;
