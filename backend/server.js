import express from 'express';
import cors from 'cors';

import { connectDB } from './config/db.js';
import productRoute from './routes/product.route.js';

const PORT = process.env.PORT || 3000;


const app = express();
app.use(
  cors({
    origin: 'http://localhost:5173',
  })
);
app.use(express.json());
app.use('/api/products', productRoute);

/*************  ✨ Windsurf Command 🌟  *************/
app.listen(PORT, () => {
  connectDB();
  console.log(`Server is running on port ${PORT}`);
});
/*******  cd059b43-c9c1-4328-ac72-db636a48705a  *******/  
            