const express = require('express');
const router = express.Router();
const { getAllUsers, createUser , getProfile} = require('../controllers/user.controller');
const {authentication} = require('../middleware/auth.middleware');
const {authorize} = require('../middleware/role.middleware');


router.get('/',getAllUsers);



router.post('/addAdmin',authentication,authorize('admin'), createUser('admin'));
router.post('/' ,authentication,authorize('admin'), createUser('user'));
router.get('/profile',authentication,authorize('user') , getProfile);


module.exports = router;