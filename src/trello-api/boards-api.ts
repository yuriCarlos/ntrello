import { api } from '@/trello-api/api';
import type { Board, BoardList, Card, Label } from './types';

async function listBoards(): Promise<Board[]> {
    const response = await api.get<Board[]>('/1/members/me/boards');
    return response.data.map((b: Board) => ({ name: b.name, id: b.id, shortLink: b.shortLink }));
}

async function listBoardCards(boardId: string): Promise<Card[]> {
    const response = await api.get<Card[]>(`/1/boards/${boardId}/cards`);
    return response.data.map((c: Card) => ({ id: c.id, name: c.name, idList: c.idList, idBoard: c.idBoard, desc: c.desc }));
}

async function listBoardLists(boardId: string): Promise<BoardList[]> {
    const response = await api.get<BoardList[]>(`/1/boards/${boardId}/lists`);
    return response.data.map((l: BoardList) => ({ id: l.id, name: l.name, idBoard: l.idBoard }));
}

async function listBoardLabels(boardId: string): Promise<Label[]> {
    const response = await api.get<Label[]>(`/1/boards/${boardId}/labels`);
    return response.data.map((l: Label) => ({ id: l.id, name: l.name, color: l.color }));
}

export { listBoards, listBoardLists, listBoardCards, listBoardLabels };