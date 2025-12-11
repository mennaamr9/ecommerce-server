const dotenv = require('dotenv')
dotenv.config();
const express = require('express');
const app = express();
app.use(express.json());
app.use(require('./middleware/cors.middleware'));



const connectDB = require('./config/db.config');
connectDB();

app.use('/uploads', express.static('uploads'));
app.use('/auth', require('./routes/auth.route'));
app.use('/user', require('./routes/user.route'));
app.use('/category', require('./routes/category.route'));
app.use('/subcategory', require('./routes/subcategory.route'));
app.use('/product', require('./routes/product.route'));
app.use('/order', require('./routes/order.route'));
app.use('/cart', require('./routes/shoppingCart.route'));
app.use('/address', require('./routes/addresses.route'));









const AppError = require('./utillities/app-error.utils');
app.use((req, res, next) => {
  next(new AppError(`can not find ${req.originalUrl} on this server`, 404))
})

const errorMiddleware = require('./middleware/error-handle.middleware');
app.use(errorMiddleware);


const port = process.env.PORT;
app.listen(port, () => {
  console.log(`server started at port ${port}`)
})