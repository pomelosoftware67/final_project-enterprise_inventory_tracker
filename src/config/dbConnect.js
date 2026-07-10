import mongoose from 'mongoose';
import colors from 'colors';

const initializeDatabase = async () => {
  try {
    const connectionUri = process.env.DATABASE;
    await mongoose.connect(connectionUri, {
      useUnifiedTopology: true,
      useNewUrlParser: true,
      useCreateIndex: true
    });
    console.log(colors.green.bold('Database successfully linked.'));
  } catch (dbError) {
    console.error(colors.red.bold('Database link failed:', dbError.message));
    process.exit(1);
  }
};

export default initializeDatabase;