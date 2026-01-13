require('dotenv').config(); // Add this line at the top

const { MongoClient } = require('mongodb');
const mongodbPassword = process.env.MONGODB_PASSWORD;
const url = `mongodb+srv://Venkat:${mongodbPassword}@cluster0.wxmazht.mongodb.net/`;

const client = new MongoClient(url);
const dbName = "mongo";

async function createConnection() {
  try {
    // connect to mongodb server
    await client.connect();
    
    // connect to database
    const db = client.db(dbName);
    const collection = db.collection("user");
    
    const findResult = await collection.find({}).toArray();
    console.log('Found documents =>', findResult);

    const data = { name: "K Venkat Sai", age: 24, city: "Hyderabad" };
    const insertResult = await collection.insertOne(data);
    console.log('Inserted documents =>', insertResult);
    
    const findAllVenkat = await collection.find({ fullName: "Venkat" }).toArray();
    console.log('Found Venkat documents =>', findAllVenkat);
    
    return "done";
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await client.close();
  }
}

createConnection().then(console.log).catch(console.error);
