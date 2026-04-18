const express = require('express');
const db = require('./db');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

app.get('/', (req, res) => {
    res.send('Hello World');
})

const menuItemsRoutes = require('./routes/menuItemRoutes');
app.use('/menu', menuItemsRoutes)

const personRoutes = require('./routes/personRoutes');
app.use('/person', personRoutes);

app.listen(3002, () => {
    console.log('Server is running on http://localhost:3000');
})
