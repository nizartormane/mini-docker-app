require('dotenv').config();
const { MongoClient } = require('mongodb');
const http = require('http');

const port = process.env.PORT || 3000;
const mongoUrl = process.env.MONGO_URL; // باش يجي من docker-compose environment

const client = new MongoClient(mongoUrl);

const server = http.createServer(async (req, res) => {
  try {
    await client.connect();
    const db = client.db(); 
    const collections = await db.listCollections().toArray();
    res.end(`Hello from Docker nizar tormane  🚀\nCollections: ${collections.map(c => c.name).join(', ')}`);
  } catch (err) {
    res.end('Error connecting to MongoDB: ' + err.message);
  }
});

server.listen(port, () => {
  console.log(`Server running on port ${port}`);
});