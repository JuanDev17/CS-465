// var fs = require('fs');
// const path = require('path');
// var trips = JSON.parse(
//   fs.readFileSync(
//     path.join(__dirname, '../../data/trips.json'),
//     'utf8'
// )
// );


// const travel = (req, res) => {
//     console.log(trips[0].description);
//     res.render('travel', { title: 'Travlr Getaway', trips });
// };

// these can go in .env files to not be exposed
const tripsEndpoint = 'http://localhost:3000/api/trips';
const options = {
    method: 'GET',
    headers: {
        'Accept': 'application/json'
    }
}

const travel = async function (res, req, next) {
    await fetch(tripsEndpoint, options)
    .then((res) => res.json())
    .then((json) => {
        let message = "";

        if(!(json instanceof Array)){
            message = "API lookup error";
            json = [];
        } else {
            if (!json.length) {
                message = "No trips exist in our database!"
            }
        }


        // render json
        res.render("travel", {title: "Travlr Gataways", trips: json, message});
    })
    .catch((err) => res.status(500).send(err.message));
}; 



module.exports = {
    travel
};