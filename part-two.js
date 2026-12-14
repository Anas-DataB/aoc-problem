const { masses } = require("./input");

const calculateFuel = (mass) => Math.floor(mass / 3) - 2;
const requireFuel = (mass) => {
    const candidate = calculateFuel(mass);
    if (candidate <= 0) {
        return 0;
    }
    return candidate + requireFuel(candidate);
};

const totalFuel = masses.reduce((acc, mass) => acc + requireFuel(mass), 0);

console.log(totalFuel);
