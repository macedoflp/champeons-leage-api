import { Router } from "express";
import { createPlayer, getPlayerById, getPlayers, deletePlayer, updatePlayer } from "./controllers/player-controller";

const router = Router();

router.get("/players", getPlayers);

router.get("/players/:id", getPlayerById);

router.post("/players", createPlayer);

router.delete("/players/:id", deletePlayer);

router.put("/players/:id", updatePlayer);

export default router;