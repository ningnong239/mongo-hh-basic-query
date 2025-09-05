import { MongoClient } from "mongodb";

const connectionString = "mongodb://127.0.0.1:27017";

console.log("------- Connecting to MongoDB to verify collection -------");
const client = new MongoClient(connectionString, {
  useUnifiedTopology: true,
});

await client.connect();
console.log("------- Connected to MongoDB Successfully -------");

const db = client.db("practice-mongo");
const collection = db.collection("pizzaOrders");

// Count total documents
const count = await collection.countDocuments();
console.log(`Total documents in pizzaOrders collection: ${count}`);

// Show a sample document
const sampleDoc = await collection.findOne();
console.log("Sample document:");
console.log(JSON.stringify(sampleDoc, null, 2));

// Show some statistics
const sizeStats = await collection.aggregate([
  { $group: { _id: "$size", count: { $sum: 1 } } }
]).toArray();
console.log("Pizza size distribution:");
console.log(sizeStats);

const creditCardStats = await collection.aggregate([
  { $group: { _id: "$credit_card_type", count: { $sum: 1 } } }
]).toArray();
console.log("Credit card type distribution:");
console.log(creditCardStats);

await client.close();
console.log("------- Verification completed -------");
