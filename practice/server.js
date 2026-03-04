const express = require('express');
const app = express();
app.use(express.json());
require('./config/db');

const userRoutes = require('./routes/userRoutes');
app.use('/', userRoutes);

const port = 9000;
app.listen(port, () => {
    console.log("server is running");
});