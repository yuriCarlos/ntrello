import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { describe, it, expect, beforeAll } from 'vitest';
import { listBoards, listBoardCards } from '@/trello-api/boards-api';
import { getCard, addLabel, updateDescription, getAttachments, downloadAttachment } from '@/trello-api/cards-api';
import type { Card } from '@/trello-api/types';

let card: Card;

beforeAll(async () => {
    const boards = await listBoards();
    expect(boards.length).toBeGreaterThan(0);

    for (const board of boards) {
        const cards = await listBoardCards(board.id);
        if (cards.length > 0) {
            card = cards[0]!;
            break;
        }
    }

    expect(card, 'No cards found across all boards — add at least one card to run these tests').toBeDefined();
});

describe('getCard', () => {
    it('returns card with desc and labels', async () => {
        const detail = await getCard(card.id);

        expect(detail).toHaveProperty('id', card.id);
        expect(detail).toHaveProperty('name');
        expect(detail).toHaveProperty('desc');
        expect(detail).toHaveProperty('labels');
        expect(Array.isArray(detail.labels)).toBe(true);
    });

    it('returns label objects with required fields', async () => {
        const detail = await getCard(card.id);
        detail.labels ??= [];
        for (const label of detail.labels) {
            expect(label).toHaveProperty('id');
            expect(label).toHaveProperty('name');
            expect(label).toHaveProperty('color');
        }
    });
});

describe('updateDescription', () => {
    it('updates the card description', async () => {
        const original = (await getCard(card.id)).desc;
        const updated = `${original}\n[test]`;

        await updateDescription(card.id, updated);

        const result = await getCard(card.id);
        expect(result.desc).toBe(updated);

        await updateDescription(card.id, original);
    });
});

describe('addLabel', () => {
    it('adds an existing board label to the card', async () => {
        const response = await import('@/trello-api/api').then(m =>
            m.api.get(`/1/boards/${card.idBoard}/labels`)
        );
        const labels: Array<{ id: string }> = response.data;
        expect(labels.length, 'No labels on the board — create at least one label to run this test').toBeGreaterThan(0);

        const labelId = labels[0]!.id;
        await addLabel(card.id, labelId);

        const detail = await getCard(card.id);
        expect(detail.labels?.some(l => l.id === labelId)).toBe(true);
    });
});

describe('getAttachments', () => {
    it('returns an array of attachments', async () => {
        const attachments = await getAttachments(card.id);

        expect(Array.isArray(attachments)).toBe(true);
        for (const attachment of attachments) {
            expect(attachment).toHaveProperty('id');
            expect(attachment).toHaveProperty('name');
            expect(attachment).toHaveProperty('url');
            expect(attachment).toHaveProperty('mimeType');
            expect(attachment).toHaveProperty('isUpload');
        }
    });
});

describe('downloadAttachment', () => {
    it('downloads an uploaded image attachment to disk', async () => {
        const attachments = await getAttachments(card.id);
        const image = attachments.find(a => a.isUpload && a.mimeType.startsWith('image/'));

        if (!image) {
            console.log('Skipping: no uploaded image attachment found on the card');
            return;
        }

        const destDir = fs.mkdtempSync(path.join(os.tmpdir(), 'trello-test-'));
        const destPath = await downloadAttachment(card.id, image, destDir);

        expect(fs.existsSync(destPath)).toBe(true);
        expect(fs.statSync(destPath).size).toBeGreaterThan(0);

        fs.rmSync(destDir, { recursive: true });
    });
});
