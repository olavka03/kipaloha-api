import express from 'express';
import * as envConfig from '@config/env';
import { middlewares } from '@middlewares';
import { trustpilotRouter } from '@routes';

const app = express();

app.use(middlewares.cors);
app.use(middlewares.json);

app.use('/trustpilot', trustpilotRouter);

app.use(middlewares.error);

app.listen(envConfig.PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Server is running on http://localhost:${envConfig.PORT}`);
});
