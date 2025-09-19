// seed.js
const { MongoClient } = require("mongodb");

const uri = "mongodb://root:password@localhost:27017/?authSource=admin";
const client = new MongoClient(uri);

async function seed() {
  try {
    await client.connect();
    const db = client.db("test");

    // Drop existing collections
    await db.collection("users").deleteMany({});
    await db.collection("products").deleteMany({});

    // Insert users
    const users = [
      { name: "Alice", email: "alice@example.com", age: 25 },
      { name: "Bob", email: "bob@example.com", age: 30 },
      { name: "Charlie", email: "charlie@example.com", age: 22 },
    ];
    await db.collection("users").insertMany(users);

    // Insert products
    const products = [
      { name: "Laptop", price: 1200, inStock: true },
      { name: "Phone", price: 800, inStock: false },
      { name: "Tablet", price: 450, inStock: true },
    ];
    await db.collection("products").insertMany(products);

    console.log("✅ Seed data inserted successfully!");
  } catch (err) {
    console.error("❌ Error seeding data:", err);
  } finally {
    await client.close();
  }
}

seed();
