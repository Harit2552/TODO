const express = require('express');
const connectDB = require('./db/db');
const router = require('./routes/taskRoutes');
const cors = require('cors');

const app = express();

// in-built middlewares 
app.use(cors({
  origin: "http://127.0.0.1:5500"
}));
app.use(express.json());
app.use(router);

connectDB();

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`server is listening on port ${PORT}`);
});

app.get("/", (req, res) => {
    res.send("HELLO!");
})
