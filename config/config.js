const config = {
  env: process.env.NODE_ENV || "development",
  port: process.env.PORT || 3000,
  jwtSecret: process.env.JWT_SECRET || "LibraryHub_Gabriel_2026",
  mongoUri:
    process.env.MONGODB_URI ||
    "mongodb://127.0.0.1:27017/libraryhub",
};

export default config;