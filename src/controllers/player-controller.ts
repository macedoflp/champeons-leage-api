import { Request, Response } from "express";
import { getPlayerByIdService, getPlayerService, createPlayerService, deletePlayerByIdService, updatePlayerByIdService } from "../services/players-service";


export const getPlayers = async (req: Request, res: Response) => {
    const httpResponse = await getPlayerService();
    res.status(httpResponse.statusCode).json(httpResponse.body);
};

export const getPlayerById = async (req: Request, res: Response) => {
    const id  = req.params.id;
    const httpResponse = await getPlayerByIdService(Number(id));
    console.log(httpResponse);
    res.status(httpResponse.statusCode).json(httpResponse.body);
}

export const createPlayer = async (req: Request, res: Response) => {
    const bodyValue = req.body;
    const httpResponse = await createPlayerService(bodyValue);

    res.status(httpResponse.statusCode).json(httpResponse.body);
}

export const deletePlayer = async (req: Request, res: Response) => {

    const id  = req.params.id;
    const httpResponse = await deletePlayerByIdService(Number(id));
    res.status(httpResponse.statusCode).json(httpResponse.body);
}

export const updatePlayer = async (req: Request, res: Response) => {

    const id  = req.params.id;
    const bodyValue = req.body;
    const httpResponse = await updatePlayerByIdService(Number(id), bodyValue);
    res.status(httpResponse.statusCode).json(httpResponse.body);
}