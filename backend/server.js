import express from 'express';
import cors from 'cors';
import { pathToFileURL } from 'node:url';
import taskRoutes from './routes/tasks.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Task Manager API is running');
});

app.use('/api/tasks', taskRoutes);
app.use((req, res) => res.status(404).json({ error: 'Route not found' }));
app.use(errorHandler);

// Allow tests to import the app without opening the fixed development port.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
}

export default app;
