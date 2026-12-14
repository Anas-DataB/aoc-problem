const { masses } = require("./input");

const calculateFuel = (mass) => Math.floor(mass / 3) - 2;
const totalFuel = masses.reduce((acc, mass) => acc + calculateFuel(mass), 0);
