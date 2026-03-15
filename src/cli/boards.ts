import { Command } from 'commander';
import { listBoards, listBoardLists, listBoardCards, listBoardLabels } from '@/trello-api/boards-api';

export async function listBoardsAction(): Promise<void> {
    const boards = await listBoards();
    boards.forEach(b => console.log(`${b.id}  ${b.name}  (${b.shortLink})`));
}

export async function listBoardListsAction(boardId: string): Promise<void> {
    const lists = await listBoardLists(boardId);
    lists.forEach(l => console.log(`${l.id}  ${l.name}`));
}

export async function listBoardCardsAction(boardId: string): Promise<void> {
    const cards = await listBoardCards(boardId);
    cards.forEach(c => console.log(`${c.id}  ${c.name}  [list: ${c.idList}]`));
}

export async function listBoardLabelsAction(boardId: string): Promise<void> {
    const labels = await listBoardLabels(boardId);
    labels.forEach(l => console.log(`${l.id}  ${l.name}  [${l.color}]`));
}

export function createBoardsCommand(): Command {
    const boards = new Command('boards').description('Manage Trello boards');

    boards.command('list')
        .description('List all boards for the authenticated user')
        .action(listBoardsAction);

    boards.command('lists <boardId>')
        .description('List all lists in a board')
        .action(listBoardListsAction);

    boards.command('cards <boardId>')
        .description('List all cards in a board')
        .action(listBoardCardsAction);

    boards.command('labels <boardId>')
        .description('List all labels in a board')
        .action(listBoardLabelsAction);

    return boards;
}
