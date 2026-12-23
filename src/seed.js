import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import mongoose from "mongoose";
import Restaurant from "./models/Restaurant.js";
import Dish from "./models/Dish.js";

dotenv.config();

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MongoDB");

  const restaurants = JSON.parse(
    fs.readFileSync(path.resolve("data/restaurants.json"), "utf-8")
  );
  const dishes = JSON.parse(
    fs.readFileSync(path.resolve("data/dishes.json"), "utf-8")
  );

  await Restaurant.deleteMany({});
  await Dish.deleteMany({});

  await Restaurant.insertMany(restaurants);
  await Dish.insertMany(dishes);

  console.log(`Seeded ${restaurants.length} restaurants and ${dishes.length} dishes.`);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});