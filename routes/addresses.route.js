const express = require('express');
const router = express.Router();
const { addAddress, getAllAddresses,
   getDefaultAddress ,editAddress ,deleteAddress } = require('../controllers/address.controller');
const {authentication} = require('../middleware/auth.middleware');
const {authorize} = require('../middleware/role.middleware');

// Add new address
router.post('/add', authentication, authorize('user'), addAddress);

// Get all addresses
router.get('/', authentication, authorize('user'), getAllAddresses);

// Get default address
router.get('/default', authentication, authorize('user'), getDefaultAddress);

// edit address
router.put('/:id', authentication, authorize('user'), editAddress);

// delte address
router.delete('/:id', authentication, authorize('user'), deleteAddress);

module.exports = router;
