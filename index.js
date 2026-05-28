const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

/*delete later*/
console.log('URI:', process.env.MONGODB_URI);



const userRoutes = require('./routes/userRoutes');
const movieRoutes = require('./routes/movieRoutes');

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGODB_STRING)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

app.use('/users', userRoutes);
app.use('/movies', movieRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));