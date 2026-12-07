
const corsOptions = {
  origin: [
    "http://localhost:5173",
    "http://localhost:4173",
    "https://chatfrontend-iy48ptnf9-adarshcos-projects.vercel.app",
    process.env.CLIENT_URL,
  ].filter(Boolean),

  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],

  credentials: true,

  allowedHeaders: ["Content-Type", "Authorization"],
};

const CHATTU_TOKEN = "chat-token";

export { corsOptions, CHATTU_TOKEN };
