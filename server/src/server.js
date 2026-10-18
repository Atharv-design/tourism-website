import express from 'express';
import http from 'http';
import cors from 'cors';
import dotenv from 'dotenv';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer';

import { connectDB } from './config/db.js';
import { typeDefs } from './schema/typeDefs.js';
import { resolvers } from './schema/resolvers.js';
import { buildAuthContext } from './middleware/auth.js';
import { paymentRouter } from './routes/paymentRoutes.js';

dotenv.config();

const startServer = async () => {
  const app = express();
  const httpServer = http.createServer(app);

  // Connect to MongoDB
  await connectDB();

  // Initialize Apollo Server
  const server = new ApolloServer({
    typeDefs,
    resolvers,
    plugins: [ApolloServerPluginDrainHttpServer({ httpServer })],
  });

  await server.start();

  app.use(cors({
    origin: (origin, callback) => callback(null, true),
    credentials: true,
  }));
  app.use(express.json());

  // Health check endpoint
  app.get('/health', (req, res) => {
    res.json({ status: 'ok', service: 'Travel100 Apollo Server' });
  });

  // Dedicated UPI & FamPay Real-Time Payment Engine
  app.use('/api/payment', paymentRouter);

  // Apollo GraphQL endpoint
  app.use(
    '/graphql',
    expressMiddleware(server, {
      context: buildAuthContext,
    })
  );

  const PORT = process.env.PORT || 4000;
  httpServer.listen(PORT, () => {
    console.log(`🚀 Travel100 Apollo Server ready at http://localhost:${PORT}/graphql`);
  });
};

startServer().catch((err) => {
  console.error('Failed to start Apollo Server:', err);
});
