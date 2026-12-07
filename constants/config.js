
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:4173",

  // Permanent Vercel production domain
  "https://chatfrontendapp.vercel.app",

  // Git main domain
  "https://chatfrontendapp-git-main-adarshcos-projects.vercel.app",
];

const corsOptions = {
  origin: (origin, callback) => {
    // Allow requests without an Origin header (e.g. Postman)
    if (!origin) {
      return callback(null, true);
    }

    // Allow exact domains
    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    // Allow all deployment URLs belonging to this Vercel project
    const isVercelDeployment =
      /^https:\/\/chatfrontend-[a-z0-9]+-adarshcos-projects\.vercel\.app$/.test(origin);

    if (isVercelDeployment) {
      return callback(null, true);
    }

    console.log("Blocked CORS origin:", origin);
    return callback(new Error("Not allowed by CORS"));
  },

  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],

  credentials: true,

  allowedHeaders: ["Content-Type", "Authorization"],
};

const CHATTU_TOKEN = "chat-token";

export { corsOptions, CHATTU_TOKEN };
