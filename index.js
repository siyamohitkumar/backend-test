import express from 'express';

const port = 8000;
const app = express();

app.get("/", (req, res) => {
    res.json({
        message: "Server is running"
    })
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
})