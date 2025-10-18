const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Initialize passport
const passport = require('./config/passport');
app.use(passport.initialize());

// Mount routes
app.use('/', require('./routes/authRoutes'));
app.use('/activities', require('./routes/activityRoutes'));
app.use('/communities', require('./routes/communityRoutes'));
app.use('/events', require('./routes/eventRoutes'));
app.use('/event-photos', require('./routes/eventPhotoRoutes'));
app.use('/impact', require('./routes/impactRoutes'));
app.use('/participation', require('./routes/participationRoutes'));
app.use('/rating', require('./routes/ratingRoutes'));
app.use('/users', require('./routes/userRoutes'));
app.use('/verification', require('./routes/verificationRoutes'));

// Basic health route
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'ImpactHub backend running' });
});

// Error handler
const errorHandler = require('./middleware/errorHandler');
app.use(errorHandler);

module.exports = app;
