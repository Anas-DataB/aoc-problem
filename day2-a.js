const input =
    "1,84,44,3,1,1,2,3,1,3,4,3,1,5,0,3,2,1,10,19,1,19,5,23,2,23,9,27,1,5,27,31,1,9,31,35,1,35,10,39,2,13,39,43,1,43,9,47,1,47,9,51,1,6,51,55,1,13,55,59,1,59,13,63,1,13,63,67,1,6,67,71,1,71,13,75,2,10,75,79,1,13,79,83,1,83,10,87,2,9,87,91,1,6,91,95,1,9,95,99,2,99,10,103,1,103,5,107,2,6,107,111,1,111,6,115,1,9,115,119,1,9,119,123,2,10,123,127,1,127,5,131,2,6,131,135,1,135,5,139,1,9,139,143,2,143,13,147,1,9,147,151,1,151,2,155,1,9,155,0,99,2,0,14,0";

// const input = "1, 9, 10, 3, 2, 3, 11, 0, 99, 30, 40, 50";

const parser = (input) => input.split(",").map((ele) => Number(ele));
const program = parser(input);

const add = (machine) => {
    const { program, ip } = machine;
    const [inst, operand1, operand2, result] = program.slice(ip, ip + 4);
    program[result] = program[operand1] + program[operand2];
    machine.ip += 4;
};

const multi = (machine) => {
    const { program, ip } = machine;
    const [inst, operand1, operand2, result] = program.slice(ip, ip + 4);

    program[result] = program[operand1] * program[operand2];
    machine.ip += 4;
};

const halt = (machine) => {
    machine.isHalted = true;
};

const opcode = {
    1: "ADD",
    2: "MULTI",
    99: "HALT",
};
const execute = (machine) => {
    const currInst = machine.program[machine.ip];
    const op = opcode[currInst];
    console.log(machine);
    switch (op) {
        case "ADD":
            add(machine);
            break;
        case "MULTI":
            multi(machine);
            break;
        case "HALT":
            halt(machine);
            break;
        default:
            machine.error = true;
            return;
    }
};

const executeMachine = (program) => {
    const machine = {
        program,
        ip: 0,
        isHalted: false,
        error: false,
    };
    while (!machine.isHalted && !machine.error) {
        execute(machine);
    }
    return machine;
};

const result = executeMachine(program);
console.log(result.program);
