import express from 'express';
import cors from 'cors';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import { connectDB } from '../server/src/config/db.js';
import { typeDefs } from '../server/src/schema/typeDefs.js';
import { resolvers } from '../server/src/schema/resolvers.js';
import { buildAuthContext } from '../server/src/middleware/auth.js';
import { paymentRouter } from '../server/src/routes/paymentRoutes.js';

let app;
let apolloServer;

async function getExpressApp() {
  if (app) return app;

  app = express();

  // Connect to MongoDB Atlas
  try {
    await connectDB();
  } catch (err) {
    console.error('MongoDB Atlas connection error in Vercel Serverless:', err);
  }

  apolloServer = new ApolloServer({
    typeDefs,
    resolvers,
    introspection: true,
  });

  await apolloServer.start();

  app.use(
    cors({
      origin: (origin, callback) => callback(null, true),
      credentials: true,
    })
  );
  app.use(express.json());

  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      service: 'SAFAR Luxury Apollo Serverless on Vercel',
      timestamp: new Date().toISOString(),
    });
  });

  // Dedicated UPI & FamPay Real-Time Payment Engine
  app.use('/api/payment', paymentRouter);

  const apolloHandler = expressMiddleware(apolloServer, {
    context: buildAuthContext,
  });

  // Handle all GraphQL endpoints whether accessed as /graphql, /api/graphql, or /api/index rewrite
  app.use(['/graphql', '/api/graphql', '/api/index'], apolloHandler);
  app.use('/api', (req, res, next) => {
    if (req.path.startsWith('/payment')) return next();
    return apolloHandler(req, res, next);
  });
  app.use(apolloHandler);

  return app;
}

export default async function handler(req, res) {
  const server = await getExpressApp();
  return server(req, res);
}
