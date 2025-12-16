import express from 'express';
import routes from './routes.js';
import fileRouteConfig from './config/fileroutes.cjs';
import cors from 'cors';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/category-file', fileRouteConfig);
app.use('/product-file', fileRouteConfig);
app.use(cors());

app.use(routes);

export default app;
