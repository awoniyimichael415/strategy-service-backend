require('dotenv').config();

const express = require('express');
const cors = require('cors');
const passport = require("passport");
const authRoutes = require('./routes/auth');
const discussionRoutes = require('./routes/discussion');
const strategyRoutes = require('./routes/strategy');
const { errorHandler } = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(passport.initialize());

// Routes
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

app.use('/api/auth', authRoutes);
app.use('/api/discussions', discussionRoutes);
app.use('/api/strategies', strategyRoutes);

// Error handling
app.use(errorHandler);

// Passport auth
async function initiateAuth() {
  try {
    const auth = require('./middleware/passport');
    await auth(passport);
    passport._strategy('google-auth-token').authenticate({});
  } catch (err) {
    console.log("| Error occurred:", err.message);
  }

  return null;
}
initiateAuth();

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📝 Health check: http://localhost:${PORT}/health`);
});
