import e from "express";
import { PlayerModel } from "../models/player-model";

const database: PlayerModel[] = [
    {
        id: 1,
        name: "Cristiano Ronaldo"
    },
    {
        id: 2,
        name: "Lionel Messi"
    }
];

export const findAllPlayers = async (): Promise<PlayerModel[]> => {
    return database;
};

export const findPlayerById = async (id: number): Promise<PlayerModel | undefined> => {
    return database.find(player => player.id === id);
};

export const createPlayer = async (player: PlayerModel): Promise<PlayerModel> => {
    database.push(player);
    return player;
}

export const deletePlayerById = async (id: number): Promise<void> => {
    const index = database.findIndex(player => player.id === id);
    database.splice(index, 1);
};

export const updatePlayerById = async (id: number, player: PlayerModel): Promise<PlayerModel | undefined> => {
    const index = database.findIndex(player => player.id === id);
    database[index] = player;
    return player;
};