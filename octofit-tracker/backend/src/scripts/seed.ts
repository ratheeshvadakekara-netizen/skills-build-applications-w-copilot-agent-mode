import mongoose from 'mongoose';
import { User } from '../models/User';
import { Team } from '../models/Team';
import { Activity } from '../models/Activity';
import { Workout } from '../models/Workout';

const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';

/**
 * Seed the octofit_db database with test data
 * @param disconnectAfter - If true, disconnects from MongoDB after seeding (default: true for CLI usage)
 */
export async function seedDatabase(disconnectAfter: boolean = true) {
  try {
    // Only connect if not already connected (allows server.ts to reuse existing connection)
    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(connectionString);
      console.log('✅ Connected to MongoDB');
    } else {
      console.log('✅ Using existing MongoDB connection');
    }

    // Clear existing data
    await User.deleteMany({});
    await Team.deleteMany({});
    await Activity.deleteMany({});
    await Workout.deleteMany({});
    console.log('✅ Cleared existing data');

    // Create test users
    const users = await User.insertMany([
      {
        name: 'Alice Johnson',
        email: 'alice@octofit.com',
        password: 'hash_alice123',
        bio: 'Fitness enthusiast and marathon runner',
      },
      {
        name: 'Bob Smith',
        email: 'bob@octofit.com',
        password: 'hash_bob123',
        bio: 'CrossFit lover',
      },
      {
        name: 'Carol Davis',
        email: 'carol@octofit.com',
        password: 'hash_carol123',
        bio: 'Yoga and meditation instructor',
      },
    ]);
    console.log('✅ Created 3 test users');

    // Create test teams
    const teams = await Team.insertMany([
      {
        name: 'Morning Warriors',
        description: 'Early risers focused on fitness',
        members: [users[0]._id, users[1]._id],
        createdBy: users[0]._id,
      },
      {
        name: 'Yoga Squad',
        description: 'Mindfulness and wellness group',
        members: [users[2]._id],
        createdBy: users[2]._id,
      },
    ]);
    console.log('✅ Created 2 test teams');

    // Create test activities
    const activities = await Activity.insertMany([
      {
        userId: users[0]._id,
        type: 'Running',
        duration: 45,
        calories: 450,
        distance: 7.5,
        intensity: 'high',
        date: new Date(),
      },
      {
        userId: users[0]._id,
        type: 'Cycling',
        duration: 60,
        calories: 500,
        distance: 25,
        intensity: 'medium',
        date: new Date(Date.now() - 86400000),
      },
      {
        userId: users[1]._id,
        type: 'CrossFit',
        duration: 50,
        calories: 400,
        intensity: 'high',
        date: new Date(),
      },
      {
        userId: users[2]._id,
        type: 'Yoga',
        duration: 60,
        calories: 200,
        intensity: 'low',
        date: new Date(),
      },
    ]);
    console.log('✅ Created 4 test activities');

    // Create test workouts
    const workouts = await Workout.insertMany([
      {
        userId: users[0]._id,
        teamId: teams[0]._id,
        name: 'Morning Run',
        exercises: [
          { name: 'Warm-up', sets: 1, reps: 5 },
          { name: 'Sprint intervals', sets: 5, reps: 1 },
        ],
        date: new Date(),
        completed: true,
      },
      {
        userId: users[1]._id,
        teamId: teams[0]._id,
        name: 'CrossFit WOD',
        exercises: [
          { name: 'Squats', sets: 3, reps: 10 },
          { name: 'Pull-ups', sets: 3, reps: 8 },
        ],
        date: new Date(),
        completed: false,
      },
      {
        userId: users[2]._id,
        teamId: teams[1]._id,
        name: 'Evening Yoga',
        exercises: [
          { name: 'Sun salutations', sets: 1, reps: 10 },
          { name: 'Asanas', sets: 1, reps: 15 },
        ],
        date: new Date(),
        completed: true,
      },
    ]);
    console.log('✅ Created 3 test workouts');

    console.log('✅ Database seeding complete!');
    
    // Only disconnect if this is a CLI invocation (disconnectAfter = true)
    if (disconnectAfter) {
      await mongoose.disconnect();
      console.log('✅ Disconnected from MongoDB');
    }
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    if (disconnectAfter) {
      process.exit(1);
    } else {
      throw error; // Re-throw for server startup to handle
    }
  }
}

// CLI invocation - run with disconnection
if (require.main === module) {
  seedDatabase(true);
}
