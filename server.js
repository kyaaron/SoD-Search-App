// Entry point for the application. Express is initialized and started here.
import express from 'express';
import cors from 'cors';
import alcoholRoutes from './src/routes/alcohol.js';

const app = express();
const port = 3000;

app.use(cors());
app.use('/api', alcoholRoutes);

app.get('/', (req, res) => {
    res.send('Hello, World!');
})

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});

export default app;