import express from 'express';
import cors from 'cors';
import colors from 'colors';
import dotenv from 'dotenv';
import initializeDatabase from './config/dbConnect.js';

// Route imports
import itemRoutes from './endpoints/item.route.js';
import labelRoutes from './endpoints/label.route.js';
import divisionRoutes from './endpoints/division.route.js';
import outletRoutes from './endpoints/outlet.route.js';
import registryRoutes from './endpoints/registry.route.js';
import vendorRoutes from './endpoints/vendor.route.js';
import accountRoutes from './endpoints/account.route.js';

dotenv.config();
const serverApp = express();
const serverPort = process.env.PORT || 8080;

// Middleware
serverApp.use(express.json());
serverApp.use(cors());
serverApp.set('view engine', 'pug');

// Initialize DB
initializeDatabase();

// Base View
serverApp.get('/', (request, response) => {
  response.render('index');
});

// Register Endpoints
serverApp.use('/api/v1/item', itemRoutes);
serverApp.use('/api/v1/label', labelRoutes);
serverApp.use('/api/v1/division', divisionRoutes);
serverApp.use('/api/v1/outlet', outletRoutes);
serverApp.use('/api/v1/registry', registryRoutes);
serverApp.use('/api/v1/vendor', vendorRoutes);
serverApp.use('/api/v1/account', accountRoutes);

// 404 Handler
serverApp.all('*', (request, response) => {
  response.status(404).send('Endpoint unavailable');
});

// Boot Server
serverApp.listen(serverPort, () => {
  console.log(colors.yellow.bold(`Server activated on port ${serverPort}...`));
});