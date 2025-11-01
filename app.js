import express from 'express';
import userRouter from './user.js';
import morgan from 'morgan'
import middleWare from './spamBlockMiddleware.js';

const app = express();
const port = 3000;


app.get('/', (req, res) => {
    res.send('<h1 style="font-size:5em;color:red; font-family:arial; text-align:center;" >hello world !</h1>');
});

app.use(express.json());

app.use(morgan('short'))
app.use(middleWare)

app.use("/users", userRouter)





app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});