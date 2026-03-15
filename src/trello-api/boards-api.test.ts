import { describe, it, expect } from 'vitest';
import { listBoards, listBoardLists, listBoardCards } from '@/trello-api/boards-api';

describe('listBoards', () => {
    it('returns an array of boards with required fields', async () => {
        const boards = await listBoards();

        expect(Array.isArray(boards)).toBe(true);
        for (const board of boards) {
            expect(board).toHaveProperty('id');
            expect(board).toHaveProperty('name');
            expect(board).toHaveProperty('shortLink');
        }
    });
});

describe('listBoardLists', () => {
    it('returns lists with required fields for the first board', async () => {
        const boards = await listBoards();
        expect(boards.length).toBeGreaterThan(0);

        const lists = await listBoardLists(boards[0]!.id);

        expect(Array.isArray(lists)).toBe(true);
        for (const list of lists) {
            expect(list).toHaveProperty('id');
            expect(list).toHaveProperty('name');
            expect(list).toHaveProperty('idBoard', boards[0]!.id);
        }
    });
});

describe('listBoardCards', () => {
    it('returns cards with required fields for the first board', async () => {
        const boards = await listBoards();
        expect(boards.length).toBeGreaterThan(0);

        const cards = await listBoardCards(boards[0]!.id);

        expect(Array.isArray(cards)).toBe(true);
        for (const card of cards) {
            expect(card).toHaveProperty('id');
            expect(card).toHaveProperty('name');
            expect(card).toHaveProperty('idList');
            expect(card).toHaveProperty('idBoard', boards[0]!.id);
            expect(card).toHaveProperty('desc');
        }
    });
});
