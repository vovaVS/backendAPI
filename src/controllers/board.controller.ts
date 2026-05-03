import {RequestHandler} from "express";

export const CreateBoardController: RequestHandler  = async (req, res) => {
    res.status(200).send({"message": "New Board"});
}

export const  DeleteBoardController: RequestHandler = async (req, res) => {
    res.status(200).send({"message": "delete Board"});
}

export const UpdateBoardController: RequestHandler = async (req, res) => {
    res.status(200).send({"message": "update Board"});
}

export const RenderBoardController: RequestHandler = async (req, res) => {
    res.status(200).send({"message": "New Board"});
}