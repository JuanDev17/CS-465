// db connection and trip schema
const Mongoose = require('./db');
const Trip = require('./travlr');

// read data from JSON file
const fs = require('fs');
const path = require('path');

const tripsPath = path.join(__dirname, '../../data/trips.json');
const trips = JSON.parse(fs.readFileSync(tripsPath, 'utf8'));

// delete existing records, insert seed data
const seedDB = async () => {
  await Trip.deleteMany({});
  await Trip.insertMany(trips);
};

// close connection and exit MongoDB
seedDB()
  .then(async () => {
    await Mongoose.connection.close();
    process.exit(0);
  })
