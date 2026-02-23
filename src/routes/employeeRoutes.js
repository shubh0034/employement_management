const express = require('express');
const router = express.Router();
const controller = require('../controllers/employeeController');

router.post('/', controller.createEmployee);
router.get('/', controller.getAllEmployees);
router.get('/search', controller.searchEmployees);
router.get('/:id', controller.getEmployeeById);
router.put('/:id', controller.updateEmployee);
router.delete('/:id', controller.deleteEmployee);

module.exports = router;
