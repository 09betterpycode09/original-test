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
                    /console\.log\(/.test(code) &&
                    /D-01/.test(code)
            },
            {
                x: 9,
                y: 6,
                title: "Energy Variable",
                description: 'Energy nomli variable yarat va console ga chiqar.',
                help: 'let energy = 100; console.log(energy);',
                check: (code) =>
                    /\b(let|const)\s+energy\s*=/.test(code) &&
                    /console\.log\(\s*energy/.test(code)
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
                    /\b(let|const)\s+battery\s*=\s*100\b/.test(code) &&
                    /console\.log\(\s*battery/.test(code)
            },
            {
                x: 9,
                y: 5,
                title: "Robot Speed",
                description: "speed nomli const yarat, qiymatini 5 qilib, console ga chiqar.",
                help: 'const speed = 5; console.log(speed);',
                check: (code) =>
                    /\bconst\s+speed\s*=\s*5\b/.test(code) &&
                    /console\.log\(\s*speed/.test(code)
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
                    /\b(let|const)\s+name\s*=\s*["'`]D-01["'`]/.test(code) &&
                    /console\.log\(\s*name/.test(code)
            },
            {
                x: 3,
                y: 4,
                title: "Power Level",
                description: "power nomli variable yarat, qiymatini 100 qilib, console ga chiqar.",
                help: 'let power = 100; console.log(power);',
                check: (code) =>
                    /\b(let|const)\s+power\s*=\s*100\b/.test(code) &&
                    /console\.log\(\s*power/.test(code)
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
                    /\bif\s*\(\s*energy\s*>\s*50\s*\)/.test(code) &&
                    /\belse\b/.test(code) &&
                    /Ready/.test(code)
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
                    /\brobots\s*=\s*\[/.test(code) &&
                    /D-01/.test(code) &&
                    /D-02/.test(code) &&
                    /D-03/.test(code)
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
                    /\bfor\s*\(/.test(code) &&
                    /<=\s*5|<\s*6/.test(code) &&
                    /console\.log\(\s*\w/.test(code)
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
                    /\bfunction\s+startRobot\s*\(/.test(code) &&
                    /console\.log\(/.test(code)
            }
        ],
    },
    {
        world: "World 1",
        level: 5,
        map: [
            [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1],
            [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
            [1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 0],
            [0, 1, 0, 1, 0, 1, 0, 2, 0, 1, 0],
            [0, 1, 2, 1, 1, 1, 0, 1, 0, 1, 0],
            [0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
            [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        ],
        start: { x: 0, y: 0 },
        finish: { x: 10, y: 8 },
        tasks: [
            {
                x: 2,
                y: 5,
                title: "While Loop",
                description: "while yordamida 1 dan 3 gacha sonlarni console ga chiqar.",
                help: "let i = 1;\nwhile (i <= 3) {\n    console.log(i);\n    i++;\n}",
                check: (code) =>
                    /\bwhile\s*\(/.test(code) &&
                    /console\.log\(/.test(code) &&
                    /\+\+|\+=/.test(code)
            },
            {
                x: 7,
                y: 4,
                title: "First Item",
                description: "robots = [\"D-01\", \"D-02\"] array yarat va birinchi elementini console ga chiqar.",
                help: "let robots = [\"D-01\", \"D-02\"];\nconsole.log(robots[0]);",
                check: (code) =>
                    /\brobots\s*=\s*\[/.test(code) &&
                    /console\.log\(\s*robots\[0\]/.test(code)
            },
        ],
    },
    {
        world: "World 2",
        level: 6,
        map: [
            [0, 1, 0, 0, 0, 1, 0, 0, 2, 0, 0],
            [0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0],
            [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0],
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
            [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
            [0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1],
            [0, 1, 0, 1, 0, 1, 0, 0, 0, 0, 0],
            [0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
            [0, 1, 0, 1, 2, 1, 0, 1, 0, 1, 0],
            [0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0],
            [0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0],
        ],
        start: { x: 0, y: 0 },
        finish: { x: 10, y: 10 },
        tasks: [
            {
                x: 8,
                y: 0,
                title: "Add Robot",
                description: "robots = [\"D-01\"] arrayiga push bilan \"D-02\" qo'sh.",
                help: "let robots = [\"D-01\"];\nrobots.push(\"D-02\");",
                check: (code) =>
                    /\brobots\s*=\s*\[/.test(code) &&
                    /robots\.push\(\s*["'`]D-02["'`]/.test(code)
            },
            {
                x: 4,
                y: 8,
                title: "Count Items",
                description: "items = [\"key\", \"chip\", \"map\"] arrayi uzunligini console ga chiqar.",
                help: "let items = [\"key\", \"chip\", \"map\"];\nconsole.log(items.length);",
                check: (code) =>
                    /\bitems\s*=\s*\[/.test(code) &&
                    /console\.log\(\s*items\.length/.test(code)
            },
        ],
    },
    {
        world: "World 2",
        level: 7,
        map: [
            [0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
            [0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0],
            [0, 0, 0, 1, 0, 0, 0, 1, 2, 1, 0, 1, 0],
            [1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0],
            [0, 1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0],
            [0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1],
            [0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0],
            [0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1, 0],
            [0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
            [0, 1, 2, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0],
            [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0],
        ],
        start: { x: 0, y: 0 },
        finish: { x: 12, y: 10 },
        tasks: [
            {
                x: 2,
                y: 9,
                title: "Robot Object",
                description: "robot nomli object yarat: name \"D-01\", energy 100.",
                help: "const robot = { name: \"D-01\", energy: 100 };",
                check: (code) =>
                    /\brobot\s*=\s*\{/.test(code) &&
                    /name\s*:\s*["'`]D-01["'`]/.test(code) &&
                    /energy\s*:\s*100\b/.test(code)
            },
            {
                x: 8,
                y: 2,
                title: "Read Property",
                description: "robot object ichidagi energy qiymatini console ga chiqar.",
                help: "const robot = { energy: 100 };\nconsole.log(robot.energy);",
                check: (code) =>
                    /\brobot\s*=\s*\{/.test(code) &&
                    /console\.log\(\s*robot\.energy/.test(code)
            },
        ],
    },
    {
        world: "World 2",
        level: 8,
        map: [
            [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [1, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1],
            [0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 0, 0],
            [0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0],
            [0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 1, 0],
            [1, 1, 2, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0],
            [0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 0, 0],
            [0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
            [0, 0, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
            [0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1],
            [0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
            [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
            [0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        ],
        start: { x: 0, y: 0 },
        finish: { x: 12, y: 12 },
        tasks: [
            {
                x: 2,
                y: 5,
                title: "Return Value",
                description: "add(a, b) functioni ikki son yig'indisini qaytarsin.",
                help: "function add(a, b) {\n    return a + b;\n}",
                check: (code) =>
                    /\bfunction\s+add\s*\(\s*a\s*,\s*b\s*\)/.test(code) &&
                    /\breturn\s+a\s*\+\s*b/.test(code)
            },
            {
                x: 2,
                y: 12,
                title: "Arrow Function",
                description: "double nomli arrow function yarat: sonni 2 ga ko'paytirsin.",
                help: "const double = (x) => x * 2;",
                check: (code) =>
                    /\bconst\s+double\s*=/.test(code) &&
                    /=>/.test(code) &&
                    /\*\s*2\b/.test(code)
            },
        ],
    },
    {
        world: "World 2",
        level: 9,
        map: [
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 1, 0],
            [0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0],
            [0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 2],
            [0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
            [0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0],
            [0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
            [0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0],
            [0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1],
            [0, 1, 0, 1, 0, 0, 2, 0, 0, 0, 0, 1, 0, 0, 0],
            [0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0],
            [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
        ],
        start: { x: 0, y: 0 },
        finish: { x: 14, y: 12 },
        tasks: [
            {
                x: 14,
                y: 4,
                title: "Even Number",
                description: "number o'zgaruvchisi juft bo'lsa 'Even' chiqar.",
                help: "let number = 8;\nif (number % 2 === 0) {\n    console.log('Even');\n}",
                check: (code) =>
                    /\bif\s*\(/.test(code) &&
                    /%\s*2\s*===?\s*0/.test(code) &&
                    /Even/.test(code)
            },
            {
                x: 6,
                y: 10,
                title: "Sum Loop",
                description: "for loop bilan 1 dan 10 gacha yig'indini sum ga hisobla va chiqar.",
                help: "let sum = 0;\nfor (let i = 1; i <= 10; i++) {\n    sum += i;\n}\nconsole.log(sum);",
                check: (code) =>
                    /\bfor\s*\(/.test(code) &&
                    /sum\s*\+=|sum\s*=\s*sum\s*\+/.test(code) &&
                    /console\.log\(\s*sum/.test(code)
            },
        ],
    },
    {
        world: "World 2",
        level: 10,
        map: [
            [0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
            [0, 1, 0, 1, 0, 0, 0, 0, 2, 0, 0, 0, 0, 1, 0],
            [0, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0],
            [0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
            [0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0],
            [0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 2, 0],
            [1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1],
            [0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 1, 0, 1, 0],
            [0, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 0],
            [0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
            [1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
            [0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0],
            [0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
        ],
        start: { x: 0, y: 0 },
        finish: { x: 14, y: 14 },
        tasks: [
            {
                x: 2,
                y: 3,
                title: "Filter Array",
                description: "numbers = [1, 2, 3, 4] dan filter bilan 2 dan kattalarini ol.",
                help: "const numbers = [1, 2, 3, 4];\nconst big = numbers.filter((n) => n > 2);",
                check: (code) =>
                    /\bnumbers\s*=\s*\[/.test(code) &&
                    /numbers\.filter\(/.test(code) &&
                    />\s*2\b|>=\s*3\b/.test(code)
            },
            {
                x: 8,
                y: 2,
                title: "Map Array",
                description: "numbers = [1, 2, 3] dagi har bir sonni map bilan 2 ga ko'paytir.",
                help: "const numbers = [1, 2, 3];\nconst doubled = numbers.map((n) => n * 2);",
                check: (code) =>
                    /\bnumbers\s*=\s*\[/.test(code) &&
                    /numbers\.map\(/.test(code) &&
                    /\*\s*2\b/.test(code)
            },
            {
                x: 13,
                y: 6,
                title: "Final Boss",
                description: "checkEnergy(energy) functioni energy 50 dan katta bo'lsa 'Ready', aks holda 'Charge' qaytarsin.",
                help: "function checkEnergy(energy) {\n    if (energy > 50) {\n        return 'Ready';\n    }\n    return 'Charge';\n}",
                check: (code) =>
                    /\bfunction\s+checkEnergy\s*\(/.test(code) &&
                    /\bif\s*\(\s*energy\s*>\s*50\s*\)/.test(code) &&
                    /\breturn\b/.test(code) &&
                    /Ready/.test(code) &&
                    /Charge/.test(code)
            },
        ],
    },
]