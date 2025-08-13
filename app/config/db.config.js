module.exports = {
    HOST: "ep-red-violet-ae2mnos9-pooler.c-2.us-east-2.aws.neon.tech",
    USER: "neondb_owner",
    PASSWORD: "npg_rW5mMLNu3lkK",
    DB: "neondb",
    dialect: "postgres",
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false // <-- permite SSL sin verificación estricta del certificado
      }
    },
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  };

  