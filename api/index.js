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

  // Dedicated UPI & FamPay Real-Time Payment Engine with Vercel Rewrite Support
  app.use((req, res, next) => {
    const matchedPath = req.headers['x-matched-path'] || req.originalUrl || req.url;
    if (matchedPath && (matchedPath.includes('/api/payment') || matchedPath.includes('/payment'))) {
      const idx = matchedPath.indexOf('/payment');
      req.url = matchedPath.slice(idx + 8) || '/';
      return paymentRouter(req, res, next);
    }
    next();
  });
  app.use('/api/payment', paymentRouter);
  app.use('/payment', paymentRouter);

  const apolloHandler = expressMiddleware(apolloServer, {
    context: buildAuthContext,
  });

  // Handle GraphQL queries
  app.use(['/graphql', '/api/graphql'], apolloHandler);
  app.use((req, res, next) => {
    // If request reached here and is POST, check if it's GraphQL or unknown
    if (req.method === 'POST' && (req.body?.query || req.body?.operationName || req.headers['content-type']?.includes('application/json'))) {
      return apolloHandler(req, res, next);
    }
    return apolloHandler(req, res, next);
  });

  return app;
}

export default async function handler(req, res) {
  const server = await getExpressApp();
  return server(req, res);
}
