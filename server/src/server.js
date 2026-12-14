import app from './app.js';
import mongoose from 'mongoose';
import { connectDatabase } from './config/database.js';

// Connect to MongoDB before accepting HTTP requests.
try {
  await connectDatabase();
  const server = app.listen(process.env.PORT || 5000, () =>
    console.log('Portfolio API ready'),
  );
  for (const signal of ['SIGINT', 'SIGTERM'])
    process.on(signal, () =>
      server.close(async () => {
        await mongoose.disconnect();
        process.exit(0);
      }),
    );
} catch (error) {
  console.error('Database startup failed:', error.name);
  process.exit(1);
}
