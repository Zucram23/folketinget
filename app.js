const { connectDB } = require('./db');
const express = require('express');
const morgan = require('morgan');
const personRoutes = require('./routes/personRoutes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

(async () => {
    await connectDB();
    app.use(morgan('dev'));
    app.use(express.json());
    app.use('/', personRoutes);
    app.use(errorHandler);

    app.listen(3000, () =>
        console.log('Server started on http://localhost:3000')
    );
})();
