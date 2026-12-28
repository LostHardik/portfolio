import cors from 'cors';
import helmet from 'helmet';

export function applySecurity(app) {
  app.use(helmet({ contentSecurityPolicy: false }));
  app.use(
    cors({
      origin: process.env.ALLOWED_ORIGIN ? process.env.ALLOWED_ORIGIN.split(',') : true,
    })
  );
}
