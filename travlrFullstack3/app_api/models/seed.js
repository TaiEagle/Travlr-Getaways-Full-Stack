const Mongoose = require('./db')
const Trip = require('./travlr')
const fs  = require('fs')


//read and get JSON data 
const trips = JSON.parse(fs.readFileSync('./data/trips.json', 'utf8'))

//delete current records in database
const seedDB = async () => {
    //delete all
    await Trip.deleteMany({})
    //insert everything within the trips json file
    await Trip.insertMany(trips)
}

//close mongo connection 
seedDB().then(async ()=> {
    await Mongoose.connection.close();
    process.exit(0)
})