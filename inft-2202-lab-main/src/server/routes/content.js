import { Router } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const contentRoutes = Router();

// Static file serving
contentRoutes.use(express.static(path.join(__dirname, '../../../dist')));
contentRoutes.use('/node_modules', express.static(path.join(__dirname, '../../../node_modules')));

// Helper function to get the correct file path
const getFilePath = (fileName) => path.join(__dirname, '../../../dist', fileName);

contentRoutes.get('/', (req, res) => {
  res.sendFile(getFilePath('index.html'));
});

contentRoutes.get('/about', (req, res) => {
  res.sendFile(getFilePath('about.html'));
});

contentRoutes.get('/contact', (req, res) => {
  res.sendFile(getFilePath('contact.html'));
});

// Error handling for file not found
contentRoutes.use((err, req, res, next) => {
  if (err.code === 'ENOENT') {
    res.status(404).send('File not found');
  } else {
    next(err);
  }
});

export default contentRoutes;