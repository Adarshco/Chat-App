
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:4173",

  // Main Vercel domain
  "https://chatfrontendapp.vercel.app",

  // Vercel deployment domains
  "https://chatfrontendapp-git-main-adarshcos-projects.vercel.app",
  "https://chatfrontend-2yhg5hhjb-adarshcos-projects.vercel.app",
  "https://chatfrontend-kfem3lkra-adarshcos-projects.vercel.app",
];

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      console.log("Blocked CORS origin:", origin);
      callback(new Error("Not allowed by CORS"));
    }
  },

  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],

  credentials: true,

  allowedHeaders: ["Content-Type", "Authorization"],
};

const CHATTU_TOKEN = "chat-token";

export { corsOptions, CHATTU_TOKEN };
