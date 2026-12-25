export const levels = [
    {
        world: "World 1",
        level: 1,
        map: [
            [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
            [0, 0, 1, 1, 1, 0, 0, 1, 1, 1, 1, 1],
            [1, 2, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0],
            [1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
            [1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1],
            [1, 0, 0, 0, 1, 0, 0, 0, 0, 2, 0, 0],
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0],
        ],
        start: { x: 0, y: 0 },
        finish: { x: 11, y: 7 },
        tasks: [
            {
                x: 1,
                y: 2,
                title: "Robot Activation",
                description: 'D-01 robot nomini console ga chiqar.',
                help: 'let robot = "D-01"; console.log(robot);',
                check: (code) =>
                    code.includes("D-01") &&
                    code.includes("console.log")
            },
            {
                x: 9,
                y: 6,
                title: "Energy Variable",
                description: 'Energy nomli variable yarat va console ga chiqar.',
                help: 'let energy = 100; console.log(energy);',
                check: (code) =>
                    code.includes("let energy") &&
                    code.includes("console.log")
            }
        ],
    },
    {
        world: "World 1",
        level: 2,
        map: [
            [0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 1],
            [0, 0, 0, 1, 1, 0, 1, 1, 0, 0, 1, 0],
            [1, 1, 0, 1, 0, 0, 0, 0, 0, 1, 1, 0],
            [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0],
            [1, 2, 1, 1, 1, 0, 1, 1, 0, 1, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 1, 0, 2, 0, 0],
            [1, 0, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0],
            [1, 1, 1, 0, 0, 1, 1, 1, 0, 0, 0, 0]
        ],
        start: { x: 0, y: 0 },
        finish: { x: 11, y: 7 },

        tasks: [
            {
                x: 1,
                y: 4,
                title: "Battery Variable",
                description: "battery nomli variable yarat, qiymatini 100 qilib, console ga chiqar.",
                help: 'let battery = 100; console.log(battery);',
                check: (code) =>
                    code.includes("let battery") &&
                    code.includes("100") &&
                    code.includes("console.log")
            },
            {
                x: 9,
                y: 5,
                title: "Robot Speed",
                description: "speed nomli const yarat, qiymatini 5 qilib, console ga chiqar.",
                help: 'const speed = 5; console.log(speed);',
                check: (code) =>
                    code.includes("const speed") &&
                    code.includes("5") &&
                    code.includes("console.log")
            }
        ],
    },

    {
        world: "World 1",
        level: 3,
        map: [
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1],
            [0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 1, 0, 0],
            [1, 1, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 1, 0, 1],
            [0, 0, 0, 1, 1, 1, 1, 2, 1, 1, 1, 0, 0, 0, 1],
            [0, 0, 0, 2, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1],
            [1, 1, 1, 1, 0, 0, 1, 0, 0, 1, 1, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0],
            [0, 1, 1, 0, 1, 1, 1, 0, 0, 1, 0, 0, 0, 0, 0],
            [0, 1, 0, 0, 1, 0, 0, 0, 1, 1, 0, 0, 1, 1, 1],
            [0, 1, 0, 1, 1, 0, 0, 0, 0, 0, 0, 2, 0, 0, 1],
            [0, 1, 0, 0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 0, 1],
            [0, 1, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0],
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0],
        ],
        start: { x: 0, y: 0 },
        finish: { x: 14, y: 12 },

        tasks: [
            {
                x: 7,
                y: 3,
                title: "Robot Name",
                description: 'name nomli variable yarat, unga "D-01" qiymatini ber va console ga chiqar.',
                help: 'let name = "D-01"; console.log(name);',
                check: (code) =>
                    code.includes("name") &&
                    code.includes("D-01") &&
                    code.includes("console.log")
            },
            {
                x: 3,
                y: 4,
                title: "Power Level",
                description: "power nomli variable yarat, qiymatini 100 qilib, console ga chiqar.",
                help: 'let power = 100; console.log(power);',
                check: (code) =>
                    code.includes("power") &&
                    code.includes("100") &&
                    code.includes("console.log")
            },
            {
                x: 11,
                y: 9,
                title: "Security Check",
                description: "if/else yordamida energy 50 dan katta bo‘lsa, 'Ready' chiqar.",
                help: `let energy = 80;

if (energy > 50) {
    console.log("Ready");
} else {
    console.log("Not Ready");
}`,
                check: (code) =>
                    code.includes("if") &&
                    code.includes("else") &&
                    code.includes("energy") &&
                    code.includes("Ready")
            }
        ],
    },

    {
        world: "World 1",
        level: 4,
        map: [
            [0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 1],
            [0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1],
            [0, 0, 0, 0, 1, 1, 1, 0, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1],
            [1, 1, 1, 0, 1, 0, 0, 0, 0, 1, 0, 2, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1],
            [0, 0, 0, 0, 1, 0, 0, 0, 1, 1, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1],
            [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 1, 1, 0, 1],
            [2, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1],
            [0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 1, 0, 0, 1, 1, 1, 1, 0, 1, 1, 1],
            [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1],
            [1, 1, 0, 0, 0, 1, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 0, 1],
            [0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 1, 0, 0, 1],
            [0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0],
            [0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
        ],
        start: { x: 0, y: 0 },
        finish: { x: 21, y: 13 },

        tasks: [
            {
                x: 11,
                y: 3,
                title: "Robot Inventory",
                description: 'robots nomli array yarat va ichiga "D-01", "D-02", "D-03" qiymatlarini joylashtir.',
                help: 'let robots = ["D-01", "D-02", "D-03"];',
                check: (code) =>
                    code.includes("robots") &&
                    code.includes("D-01") &&
                    code.includes("D-02") &&
                    code.includes("D-03")
            },
            {
                x: 0,
                y: 6,
                title: "Energy Loop",
                description: "for loop yordamida 1 dan 5 gacha sonlarni console ga chiqar.",
                help: `for (let i = 1; i <= 5; i++) {
    console.log(i);
}`,
                check: (code) =>
                    code.includes("for") &&
                    code.includes("console.log")
            },
            {
                x: 17,
                y: 10,
                title: "Robot Function",
                description: "startRobot nomli function yarat va ichida console.log ishlat.",
                help: `function startRobot() {
    console.log("Robot started!");
}`,
                check: (code) =>
                    code.includes("function startRobot") &&
                    code.includes("console.log")
            }
        ],
    },
]
