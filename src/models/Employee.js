const mongoose = require('mongoose');

const EmployeeSchema = new mongoose.Schema(
  {
    employeeId: {
      type: String,
      unique: true,
      default: function () {
        return 'EMP' + Date.now().toString(36) + Math.floor(Math.random() * 1000);
      },
    },
    fullName: { type: String, required: [true, 'Full name is required'], trim: true },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/.+@.+\..+/, 'Please fill a valid email address'],
    },
    phoneNumber: { type: String, required: [true, 'Phone number is required'], trim: true },
    department: {
      type: String,
      required: [true, 'Department is required'],
      enum: ['HR', 'IT', 'Finance', 'Marketing', 'Sales', 'Operations', 'Other'],
      default: 'Other',
    },
    designation: { type: String, required: [true, 'Designation is required'] },
    salary: { type: Number, required: [true, 'Salary is required'], min: [0, 'Salary must be positive'] },
    dateOfJoining: { type: Date, required: [true, 'Date of joining is required'] },
    employmentType: {
      type: String,
      enum: ['Full-time', 'Part-time', 'Contract'],
      required: [true, 'Employment type is required'],
    },
    status: { type: String, enum: ['Active', 'Inactive'], default: 'Active' },
  },
  { timestamps: true }
);

EmployeeSchema.index({ email: 1 }, { unique: true });

module.exports = mongoose.model('Employee', EmployeeSchema);
