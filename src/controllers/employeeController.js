const Employee = require('../models/Employee');
const mongoose = require('mongoose');

exports.createEmployee = async (req, res, next) => {
  try {
    const payload = req.body;
    const employee = await Employee.create(payload);
    return res.status(201).json(employee);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: 'Duplicate field value', details: err.keyValue });
    }
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: 'Validation error', errors: err.errors });
    }
    next(err);
  }
};

exports.getAllEmployees = async (req, res, next) => {
  try {
    const employees = await Employee.find().sort({ createdAt: -1 });
    res.status(200).json(employees);
  } catch (err) {
    next(err);
  }
};

exports.getEmployeeById = async (req, res, next) => {
  try {
    const { id } = req.params;
    let employee = null;

    if (mongoose.isValidObjectId(id)) {
      employee = await Employee.findById(id);
    }
    if (!employee) {
      employee = await Employee.findOne({ employeeId: id });
    }

    if (!employee) return res.status(404).json({ message: 'Employee not found' });
    res.status(200).json(employee);
  } catch (err) {
    next(err);
  }
};

exports.updateEmployee = async (req, res, next) => {
  try {
    const { id } = req.params;
    const payload = req.body;

    let employee = null;
    if (mongoose.isValidObjectId(id)) {
      employee = await Employee.findByIdAndUpdate(id, payload, { new: true, runValidators: true });
    }
    if (!employee) {
      employee = await Employee.findOneAndUpdate({ employeeId: id }, payload, { new: true, runValidators: true });
    }

    if (!employee) return res.status(404).json({ message: 'Employee not found' });
    res.status(200).json(employee);
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ message: 'Duplicate field value', details: err.keyValue });
    if (err.name === 'ValidationError') return res.status(400).json({ message: 'Validation error', errors: err.errors });
    next(err);
  }
};

exports.deleteEmployee = async (req, res, next) => {
  try {
    const { id } = req.params;

    let employee = null;
    if (mongoose.isValidObjectId(id)) {
      employee = await Employee.findByIdAndDelete(id);
    }
    if (!employee) {
      employee = await Employee.findOneAndDelete({ employeeId: id });
    }

    if (!employee) return res.status(404).json({ message: 'Employee not found' });
    res.status(200).json({ message: 'Employee deleted' });
  } catch (err) {
    next(err);
  }
};

exports.searchEmployees = async (req, res, next) => {
  try {
    const { name, department } = req.query;
    const filter = {};
    if (name) filter.fullName = { $regex: name, $options: 'i' };
    if (department) filter.department = department;

    const results = await Employee.find(filter).sort({ createdAt: -1 });
    res.status(200).json(results);
  } catch (err) {
    next(err);
  }
};
