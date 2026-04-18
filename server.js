const express = require('express');
const db = require('./db');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());
const PORT = process.env.PORT || 3002;

app.get('/', (req, res) => {
    res.send('Hello World');
})

const menuItemsRoutes = require('./routes/menuItemRoutes');
app.use('/menu', menuItemsRoutes)

const personRoutes = require('./routes/personRoutes');
app.use('/person', personRoutes);


app.listen(PORT, () => {
    console.log('Server is running on http://localhost:3000');
})
