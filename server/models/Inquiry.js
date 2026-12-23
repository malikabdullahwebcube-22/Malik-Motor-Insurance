const mongoose = require('mongoose');

const inquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Customer name is required'],
      trim: true,
      maxlength: 100,
    },
    phone: {
      type: String,
      required: [true, 'Phone / WhatsApp number is required'],
      trim: true,
      maxlength: 30,
    },
    service: {
      type: String,
      required: [true, 'Please select a service'],
      enum: [
        '3rd Party Insurance',
        'Motor Insurance',
        'Vehicle Ownership Change',
        'New Registration',
        'Bike Transfer',
        'Permit',
        'Biometric Verification',
        'Online Tax',
        'Other',
      ],
    },
    vehicleType: {
      type: String,
      enum: ['Car', 'Bike', 'Commercial', 'Other'],
      default: 'Car',
    },
    vehicleNumber: {
      type: String,
      trim: true,
      uppercase: true,
      maxlength: 30,
      default: '',
    },
    message: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: '',
    },
    status: {
      type: String,
      enum: ['Pending', 'In Progress', 'Completed'],
      default: 'Pending',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.models.Inquiry || mongoose.model('Inquiry', inquirySchema);
