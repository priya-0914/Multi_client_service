require('dotenv').config();
const connectDB = require('./config/db');
const User = require('./models/User');

const users = [
  {
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'Admin123!',
    role: 'admin',
  },
  {
    name: 'Provider One',
    email: 'provider@example.com',
    password: 'Provider123!',
    role: 'provider',
  },
  {
    name: 'Jane Doe',
    email: 'user@example.com',
    password: 'User123!',
    role: 'user',
  },
];

const run = async () => {
  try {
    await connectDB();

    if (process.argv.includes('--destroy')) {
      // remove seeded users by email
      const emails = users.map((u) => u.email);
      const result = await User.deleteMany({ email: { $in: emails } });
      console.log(`Deleted ${result.deletedCount} seeded users.`);
      process.exit(0);
    }

    // create or replace seeded users
    for (const u of users) {
      // remove any existing user with same email to ensure hooks run on save
      await User.deleteOne({ email: u.email });
      const user = new User(u);
      await user.save();
      console.log(`Created user: ${u.email} / ${u.password} (${u.role})`);
    }

    console.log('\nSeeding completed. Example credentials:');
    users.forEach((u) => console.log(` - ${u.email}  /  ${u.password}  (${u.role})`));
    process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err);
    process.exit(1);
  }
};

run();
