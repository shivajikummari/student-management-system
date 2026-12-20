const request = require('supertest');
const express = require('express');
const helmet = require('helmet');
const errorHandler = require('./middleware/errorHandler');

const app = express();
app.use(express.json());
app.use(errorHandler);

// Routes that intentionally throw different error types for testing
app.get('/trigger/duplicate', (req, res, next) => {
  const err = new Error('E11000 duplicate key error');
  err.code = 11000;
  err.keyValue = { studentId: 'STU001' };
  next(err);
});

app.get('/trigger/validation', (req, res, next) => {
  const err = new Error('Validation failed');
  err.name = 'ValidationError';
  err.errors = [
    { message: 'First name is required' },
    { message: 'Email is required' },
  ];
  next(err);
});

app.get('/trigger/cast', (req, res, next) => {
  const err = new Error('Cast to ObjectId failed');
  err.name = 'CastError';
  next(err);
});

app.get('/trigger/mongo-network', (req, res, next) => {
  const err = new Error('Network timeout');
  err.name = 'MongoNetworkError';
  next(err);
});

app.get('/trigger/not-found', (req, res, next) => {
  const err = new Error('Not found');
  err.status = 404;
  next(err);
});

app.get('/trigger/generic-dev', (req, res, next) => {
  const err = new Error('Something went wrong internally');
  next(err);
});

let server;

beforeAll(() => {
  process.env.NODE_ENV = 'development';
  server = app.listen(0);
});

afterAll(() => {
  server.close();
});

describe('Error Handler Middleware', () => {
  test('returns 409 for duplicate key (code 11000)', async () => {
    const response = await request(app).get('/trigger/duplicate');
    expect(response.status).toBe(409);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toContain('already exists');
  });

  test('returns 400 for ValidationError with field messages', async () => {
    const response = await request(app).get('/trigger/validation');
    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toContain('First name is required');
    expect(response.body.message).toContain('Email is required');
  });

  test('returns 400 for CastError with generic message', async () => {
    const response = await request(app).get('/trigger/cast');
    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe('Invalid value supplied.');
  });

  test('returns 503 for MongoNetworkError', async () => {
    const response = await request(app).get('/trigger/mongo-network');
    expect(response.status).toBe(503);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toContain('Database is temporarily unavailable');
  });

  test('returns 404 for not-found errors', async () => {
    const response = await request(app).get('/trigger/not-found');
    expect(response.status).toBe(404);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe('Resource not found.');
  });

  test('returns 500 for generic errors in development with detail message', async () => {
    const response = await request(app).get('/trigger/generic-dev');
    expect(response.status).toBe(500);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe('Something went wrong internally');
  });
});
