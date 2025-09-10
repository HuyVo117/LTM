require('dotenv').config();
const app = require('./app');
const { connectDB } = require('./config/db');

const PORT = process.env.PORT || 3000;

// prefer IPv4 loopback to avoid systems that resolve 'localhost' to IPv6 ::1
const { MongoMemoryServer } = require('mongodb-memory-server');

async function start() {
  const preferred = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/userdb';
  try {
    await connectDB(preferred);
    app.listen(PORT, () => console.log(`Server on ${PORT}`));
  } catch (err) {
    console.warn('Primary MongoDB connection failed — falling back to in-memory MongoDB:', err.message);
    // start in-memory mongo for development/testing
    const mongod = await MongoMemoryServer.create();
    const memUri = mongod.getUri('userdb');
    await connectDB(memUri);
    app.listen(PORT, () => console.log(`Server on ${PORT} (using in-memory MongoDB)`));
    // stop mongod on exit
    const stop = async () => { try { await mongod.stop(); } catch (e) {} process.exit(0); };
    process.on('SIGINT', stop);
    process.on('SIGTERM', stop);
  }
}

start().catch(err => { console.error(err); process.exit(1); });
