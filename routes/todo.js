const express = require('express');
const router = express.Router();

//import the create todo controller
const { createTodo } = require('../controllers/createTodo');
const { getTodo } = require('../controllers/getTodo');
const { updateTodo } = require('../controllers/updateTodo');
const {getTodoById} = require('../controllers/getTodo');
const {deleteTodo} = require('../controllers/deleteTodo');  

//define the routes
router.post('/createTodo', createTodo);
router.get('/getTodos', getTodo);
router.put('/updateTodo',updateTodo);
router.get('/getTodo/:id',getTodoById);
router.delete('/deleteTodo/:id',deleteTodo);

module.exports = router;