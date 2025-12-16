const express  = require('express');
const app = express();

const prisma = require('./prismaClient');

const cors = require('cors');
app.use(cors());

app.get('/info', (req, res)=>{
    res.json({ MSG: " Yaycha API is working! " });
});

const server = app.listen ( 8000, ()=> {
    console.log("Server is running on http://localhost:8000");
});

const gracefulShutdown = async()=> {
    await prisma.$disconnect();
    server.close(()=> {
        console.log(" Yaycha API closed gracefully. ");
        process.exit(0);
    });
};

process.on("SIGTERM", gracefulShutdown);
process.on("SIGINT", gracefulShutdown);