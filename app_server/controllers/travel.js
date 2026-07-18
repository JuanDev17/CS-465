var fs = require('fs');
const path = require('path');
var trips = JSON.parse(
  fs.readFileSync(
    path.join(__dirname, '../../data/trips.json'),
    'utf8'
)
);


const travel = (req, res) => {
    console.log(trips[0].description);
    res.render('travel', { title: 'Travlr Getaway', trips });
};

module.exports = {
    travel
};