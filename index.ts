import express, {
  type Request,
  type Response,
  type NextFunction
} from "express";

import cors from "cors";
import helmet from "helmet";
import { PrismaClient } from "@prisma/client";

import { verifyTelegramInitData } from "./telegram.js";
import { SPECIES, REGIONS, QUESTS } from "./game-content.js";

const app = express();
const prisma = new PrismaClient();

const PORT = Number(process.env.PORT) || 3000;
const BOT_TOKEN = process.env.BOT_TOKEN;

app.use(helmet());
app.use(cors({
  origin: process.env.WEBAPP_URL || false
}));
app.use(express.json({ limit: "100kb" }));

type AuthenticatedRequest = Request & {
  telegramUser?: {
    id: number;
    first_name: string;
    username?: string;
  };
};

function authenticate(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) {
  try {
    if (!BOT_TOKEN) {
      return res.status(500).json({
        error: "BOT_TOKEN is not configured"
      });
    }

    const authorization = req.headers.authorization;

    if (!authorization?.startsWith("tma ")) {
      return res.status(401).json({
        error: "Telegram authorization required"
      });
    }

    const initData = authorization.slice(4);

    const result = verifyTelegramInitData(
      initData,
      BOT_TOKEN
    );

    req.telegramUser = result.user;
    next();
  } catch {
    return res.status(401).json({
      error: "Telegram authentication failed"
    });
  }
}

async function getOrCreatePlayer(user: NonNullable<AuthenticatedRequest["telegramUser"]>) {
  return prisma.player.upsert({
    where: {
      telegramId: BigInt(user.id)
    },
    update: {
      username: user.username ?? null,
      firstName: user.first_name
    },
    create: {
      telegramId: BigInt(user.id),
      username: user.username ?? null,
      firstName: user.first_name,
      sparks: 10,
      tokens: 0,
      level: 1,
      experience: 0,
      pet: {
        create: {
          name: "Lyumi",
          type: "Radiance",
          level: 1,
          hp: 28,
          maxHp: 28
        }
      }
    },
    include: {
      pet: true,
      ownedPets: true
    }
  });
}

// Health check
app.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    game: "MOONPAWS PETVERSE",
    version: "3.0.0",
    timestamp: new Date().toISOString()
  });
});

app.get("/api/health", async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;

    res.json({
      status: "ok",
      database: "connected"
    });
  } catch {
    res.status(503).json({
      status: "error",
      database: "unavailable"
    });
  }
});

// Telegram authorization
app.post(
  "/api/auth",
  authenticate,
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const player = await getOrCreatePlayer(req.telegramUser!);

      res.json({
        success: true,
        player: {
          id: player.id,
          telegramId: player.telegramId.toString(),
          username: player.username,
          firstName: player.firstName,
          sparks: player.sparks,
          tokens: player.tokens,
          level: player.level,
          experience: player.experience,
          pet: player.pet,
          ownedPets: player.ownedPets
        }
      });
    } catch (error) {
      console.error("Auth error:", error);

      res.status(500).json({
        error: "Could not authorize player"
      });
    }
  }
);

// Player profile
app.get(
  "/api/me",
  authenticate,
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const player = await getOrCreatePlayer(req.telegramUser!);

      res.json({
        id: player.id,
        username: player.username,
        firstName: player.firstName,
        sparks: player.sparks,
        tokens: player.tokens,
        level: player.level,
        experience: player.experience,
        pet: player.pet,
        ownedPets: player.ownedPets
      });
    } catch (error) {
      console.error("Profile error:", error);

      res.status(500).json({
        error: "Could not load profile"
      });
    }
  }
);

// Creature species
app.get("/api/species", (_req, res) => {
  res.json({
    species: SPECIES
  });
});

// World regions
app.get(
  "/api/regions",
  authenticate,
  (_req, res) => {
    res.json({
      regions: REGIONS
    });
  }
);

// Quests
app.get(
  "/api/quests",
  authenticate,
  (_req, res) => {
    res.json({
      quests: QUESTS
    });
  }
);

// Player pets
app.get(
  "/api/pets",
  authenticate,
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const player = await getOrCreatePlayer(req.telegramUser!);

      res.json({
        starterPet: player.pet,
        pets: player.ownedPets
      });
    } catch (error) {
      console.error("Pets error:", error);

      res.status(500).json({
        error: "Could not load pets"
      });
    }
  }
);

// 404
app.use((_req, res) => {
  res.status(404).json({
    error: "Route not found"
  });
});

// Global error handler
app.use((
  error: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  console.error("Server error:", error);

  res.status(500).json({
    error: "Internal server error"
  });
});

// Start server
const server = app.listen(PORT, () => {
  console.log(
    `MOONPAWS PETVERSE 3.0 running on port ${PORT}`
  );
});

async function shutdown() {
  console.log("Shutting down MOONPAWS...");

  server.close(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
}

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);