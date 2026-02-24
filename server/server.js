import http from "http";
import os from "os";

const data = []; // store data globally

const server = http.createServer((req, res) => {
    const url = req.url;
    let body = "";

    // Default header for HTML
    res.setHeader("Content-Type", "text/html");

    if (url === "/" && req.method === "GET") {
        res.end("<h1>Home Page</h1>");
    }

    else if (url === "/about" && req.method === "GET") {
        res.end("<h1>About Page</h1>");
    }

    else if (url === "/contact" && req.method === "GET") {
        res.end("<h1>Contact Page</h1>");
    }

    else if (url === "/system" && req.method === "GET") {

        const sysdata = {
            platform: os.platform(),
            arch: os.arch(),
            cpuCount: os.cpus().length,
            totalMemoryGB: (os.totalmem() / 1024 ** 3).toFixed(2),
            freeMemoryGB: (os.freemem() / 1024 ** 3).toFixed(2)
        };

        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(sysdata));
    }

    else if (url === "/senddata" && req.method === "POST") {

        req.on("data", (chunk) => {
            body += chunk;
        });

        req.on("end", () => {
            data.push(body);
            res.statusCode = 201;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ message: "Data received", data }));
        });
    }

    else if (url === "/viewdata" && req.method === "GET") {
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(data));
    }

    else {
        res.statusCode = 404;
        res.end("<h1>404 Page Not Found</h1>");
    }
});
server.listen(4001, () => {
    console.log("Server is running on port 4001");
});
