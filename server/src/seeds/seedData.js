import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { Destination } from '../models/Destination.js';
import { Package } from '../models/Package.js';
import { User } from '../models/User.js';
import { destinationsData } from './destinationsData.js';
import { generatePackagesForDestinations } from './packagesGenerator.js';

dotenv.config();

export const seedDatabase = async () => {
  try {
    await connectDB();

    console.log('🔄 Clearing existing destination and package records...');
    await Destination.deleteMany({});
    await Package.deleteMany({});

    console.log(`📍 Inserting ${destinationsData.length} Curated Luxury Destinations...`);
    const createdDestinations = await Destination.insertMany(destinationsData);
    console.log(`✅ Successfully inserted ${createdDestinations.length} destinations.`);

    console.log('📦 Generating 20 destination-specific luxury packages per destination...');
    const packagesToInsert = generatePackagesForDestinations(createdDestinations);
    
    console.log(`🚀 Inserting ${packagesToInsert.length} Packages into MongoDB...`);
    await Package.insertMany(packagesToInsert);
    console.log(`✅ Successfully inserted ${packagesToInsert.length} packages!`);

    // Verify a test user exists for smooth login
    const existingUser = await User.findOne({ email: 'traveler@gmail.com' });
    if (!existingUser) {
      console.log('👤 Creating default VIP traveler account...');
      await User.create({
        name: 'Google Traveler',
        email: 'traveler@gmail.com',
        password: '$2a$10$X8u7fFqDk5P8N1T6X4XJ6e6z1m9qZ9k2l9p7v5r4s3t2u1v0w9x8y', // hashed fallback
        role: 'user',
        isVerified: true,
        authProvider: 'google',
      });
      console.log('✅ VIP traveler created (traveler@gmail.com)');
    }

    console.log('🎉 Seeding completed successfully!');
    console.log(`Summary: ${createdDestinations.length} Destinations, ${packagesToInsert.length} Packages (${packagesToInsert.length / createdDestinations.length} packages/destination)`);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    process.exit(0);
  }
};

// Auto-run if executed directly
if (process.argv[1]?.includes('seedData.js')) {
  seedDatabase();
}
