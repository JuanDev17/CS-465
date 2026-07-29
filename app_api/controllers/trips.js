const mongoose = require('mongoose');
const Trip = require('../models/travlr'); // register model
const Model = mongoose.model('trips');

// GET: /trips - list all trips 
// status code must be included in response
// JSON response to the client 
const tripList = async(req, res) => {
    const q = await Model 
    .find({}) // return all records
    .exec(); 

    if(!q){
        return res
            .status(404)
            .json(err);
    } else {
        return res
            .status(200)
            .json(q);
    }
}

//Get: /trips/:id 
// req.params - requested params
const tripListById = async(req, res) => {
    const q = await Model 
    .find({'code': req.params.tripCode }) // return single record
    .exec(); 

    if(!q){
        return res
            .status(404)
            .json(err);
    } else {
        return res
            .status(200)
            .json(q);
    }
}

module.exports = {
    tripList,
    tripListById
}
