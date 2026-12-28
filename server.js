
const http = require('http');

let employees = [
    { id: 1, name: "Arpit", department: "IT", salary: 60000 },
    { id: 2, name: "Rahul", department: "HR", salary: 50000 }
];

let id = 3;

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'application/json');

    let url = req.url.split('/');
    let empId = Number(url[2]);

    if (req.method === 'GET' && req.url === '/employees') {
        return res.end(JSON.stringify(employees));
    }

    if (req.method === 'POST' && req.url === '/employees') {
        let body = '';

        req.on('data', chunk => body += chunk);

        req.on('end', () => {
            let emp = JSON.parse(body);
            emp.id = id++;
            employees.push(emp);
            res.end(JSON.stringify(emp));
        });
        return;
    }

    if (req.method === 'PUT' && empId) {
        let emp = employees.find(e => e.id === empId);

        if (!emp) return res.end("Employee not found");

        let body = '';
        req.on('data', chunk => body += chunk);

        req.on('end', () => {
            Object.assign(emp, JSON.parse(body));
            res.end(JSON.stringify(emp));
        });
        return;
    }

    if (req.method === 'DELETE' && empId) {
        employees = employees.filter(e => e.id !== empId);
        return res.end(JSON.stringify(employees));
    }

    res.end("Invalid Route");
});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});
