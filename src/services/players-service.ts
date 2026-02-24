import { PlayerModel } from "../models/player-model";
import { findAllPlayers, findPlayerById, createPlayer, deletePlayerById, updatePlayerById } from "../repositories/players-repository";
import { ok, noContent, created, badRequest } from "../utils/http-helper";

export const getPlayerService = async () => {

    const data = await findAllPlayers();
    let response = null;
    
    if(data) {
        response = await ok(data);
    } else {
        response = await noContent();
    }

    return response;
};

export const getPlayerByIdService = async (id: number) => {

    const data = await findPlayerById(id);
    let response = null;
    
    if(data) {
        response = await ok(data);
    } else {
        response = await noContent();
    }

    return response;
};

export const createPlayerService = async (player: PlayerModel) => {

    if(Object.keys(player).length > 0) {
        await createPlayer(player);
        return await created(player);
    } else {
        return await noContent();
    }

};

export const deletePlayerByIdService = async (id: number) => {

    const data = await findPlayerById(id);
    let response = null;
    
    if(data) {
        await deletePlayerById(id);
        response = await ok("Player deleted successfully");
    } else {
        response = await badRequest("Player not found");
    }

    return response;
};

export const updatePlayerByIdService = async (id: number, player: PlayerModel) => {

    const data = await findPlayerById(id);
    let response = null;
    
    if(data) {
        await updatePlayerById(id, player);
        response = await ok("Player updated successfully");
    } else {
        response = await badRequest("Player not found");
    }

    return response;
};