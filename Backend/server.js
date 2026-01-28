require('dotenv').config(); // Load environment variables
const app = require('./src/app');
const connectDB = require('./src/db/db');

// Connect to Database
connectDB();

// Start Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});