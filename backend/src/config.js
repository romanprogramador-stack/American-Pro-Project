import 'dotenv/config';
export const config={
  port:Number(process.env.PORT||4000),
  databaseUrl:process.env.DATABASE_URL,
  jwtSecret:process.env.JWT_SECRET,
  jwtExpiresIn:process.env.JWT_EXPIRES_IN||'8h',
  clientOrigin:process.env.CLIENT_ORIGIN||'http://localhost:5173'
};
if(!config.databaseUrl) throw new Error('DATABASE_URL is required');
if(!config.jwtSecret||config.jwtSecret.length<32) throw new Error('JWT_SECRET must be at least 32 characters');
