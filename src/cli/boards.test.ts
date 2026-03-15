import { vi, describe, it, expect, beforeEach } from 'vitest';

vi.mock('@/trello-api/boards-api', () => ({
    listBoards: vi.fn(),
    listBoardLists: vi.fn(),
    listBoardCards: vi.fn(),
    listBoardLabels: vi.fn(),
}));

import { listBoards, listBoardLists, listBoardCards, listBoardLabels } from '@/trello-api/boards-api';
import { listBoardsAction, listBoardListsAction, listBoardCardsAction, listBoardLabelsAction } from '@/cli/boards';

const mockBoards = [
    { id: 'board1', name: 'My Board', shortLink: 'abc123' },
    { id: 'board2', name: 'Other Board', shortLink: 'def456' },
];

const mockLists = [
    { id: 'list1', name: 'To Do', idBoard: 'board1' },
    { id: 'list2', name: 'Done', idBoard: 'board1' },
];

const mockCards = [
    { id: 'card1', name: 'Fix bug', idList: 'list1', idBoard: 'board1', desc: '' },
    { id: 'card2', name: 'Write tests', idList: 'list2', idBoard: 'board1', desc: 'important' },
];

const mockLabels = [
    { id: 'label1', name: 'Bug', color: 'red' },
    { id: 'label2', name: 'Feature', color: 'green' },
];

describe('listBoardsAction', () => {
    let consoleSpy: ReturnType<typeof vi.spyOn>;

    beforeEach(() => {
        vi.resetAllMocks();
        consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
    });

    it('calls listBoards and prints each board', async () => {
        vi.mocked(listBoards).mockResolvedValue(mockBoards);
        await listBoardsAction();
        expect(listBoards).toHaveBeenCalledOnce();
        expect(consoleSpy).toHaveBeenCalledWith('board1  My Board  (abc123)');
        expect(consoleSpy).toHaveBeenCalledWith('board2  Other Board  (def456)');
    });
});

describe('listBoardListsAction', () => {
    let consoleSpy: ReturnType<typeof vi.spyOn>;

    beforeEach(() => {
        vi.resetAllMocks();
        consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
    });

    it('calls listBoardLists with boardId and prints each list', async () => {
        vi.mocked(listBoardLists).mockResolvedValue(mockLists);
        await listBoardListsAction('board1');
        expect(listBoardLists).toHaveBeenCalledWith('board1');
        expect(consoleSpy).toHaveBeenCalledWith('list1  To Do');
        expect(consoleSpy).toHaveBeenCalledWith('list2  Done');
    });
});

describe('listBoardCardsAction', () => {
    let consoleSpy: ReturnType<typeof vi.spyOn>;

    beforeEach(() => {
        vi.resetAllMocks();
        consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
    });

    it('calls listBoardCards with boardId and prints each card', async () => {
        vi.mocked(listBoardCards).mockResolvedValue(mockCards);
        await listBoardCardsAction('board1');
        expect(listBoardCards).toHaveBeenCalledWith('board1');
        expect(consoleSpy).toHaveBeenCalledWith('card1  Fix bug  [list: list1]');
        expect(consoleSpy).toHaveBeenCalledWith('card2  Write tests  [list: list2]');
    });
});

describe('listBoardLabelsAction', () => {
    let consoleSpy: ReturnType<typeof vi.spyOn>;

    beforeEach(() => {
        vi.resetAllMocks();
        consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
    });

    it('calls listBoardLabels with boardId and prints each label', async () => {
        vi.mocked(listBoardLabels).mockResolvedValue(mockLabels);
        await listBoardLabelsAction('board1');
        expect(listBoardLabels).toHaveBeenCalledWith('board1');
        expect(consoleSpy).toHaveBeenCalledWith('label1  Bug  [red]');
        expect(consoleSpy).toHaveBeenCalledWith('label2  Feature  [green]');
    });
});
