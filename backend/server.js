require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const connectDatabase = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();
app.use(helmet());
const port = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'Student Management API is running.' });
});
app.use('/api/students', studentRoutes);
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'API route not found.' });
});
app.use(errorHandler);

async function startServer() {
  try {
    await connectDatabase();
    app.listen(port, () => console.log(`Server listening on port ${port}`));
  } catch (error) {
    console.error(`Unable to start server: ${error.message}`);
    process.exit(1);
  }
}

startServer();
