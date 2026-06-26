const express = require('express');
require('dotenv').config();
const studentRoutes = require('./routes/students');
const app = express();

app.use(express.json());
app.use('/students', studentRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log('Server running on port ' + PORT);
});