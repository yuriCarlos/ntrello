import { vi, describe, it, expect, beforeEach } from 'vitest';

vi.mock('@/trello-api/cards-api', () => ({
    getCard: vi.fn(),
    addLabel: vi.fn(),
    updateDescription: vi.fn(),
    getAttachments: vi.fn(),
    downloadAttachment: vi.fn(),
}));

import { getCard, addLabel, updateDescription, getAttachments, downloadAttachment } from '@/trello-api/cards-api';
import { getCardAction, addLabelAction, updateDescAction, getAttachmentsAction, downloadAttachmentAction } from '@/cli/cards';

const mockCard = {
    id: 'card123',
    name: 'Test Card',
    desc: 'A description',
    idList: 'list456',
    idBoard: 'board789',
    labels: [{ id: 'label1', name: 'Bug', color: 'red' }],
};

const mockAttachment = {
    id: 'att456',
    name: 'file.png',
    url: 'https://example.com/file.png',
    mimeType: 'image/png',
    isUpload: true,
};

describe('getCardAction', () => {
    let consoleSpy: ReturnType<typeof vi.spyOn>;

    beforeEach(() => {
        vi.resetAllMocks();
        consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
    });

    it('calls getCard with cardId and prints card details', async () => {
        vi.mocked(getCard).mockResolvedValue(mockCard);
        await getCardAction('card123');
        expect(getCard).toHaveBeenCalledWith('card123');
        expect(consoleSpy).toHaveBeenCalledWith('ID:    card123');
        expect(consoleSpy).toHaveBeenCalledWith('Name:  Test Card');
        expect(consoleSpy).toHaveBeenCalledWith('List:  list456');
        expect(consoleSpy).toHaveBeenCalledWith('Board: board789');
        expect(consoleSpy).toHaveBeenCalledWith('Desc:  A description');
        expect(consoleSpy).toHaveBeenCalledWith('Labels: Bug (red)');
    });

    it('does not print Labels line when card has no labels', async () => {
        vi.mocked(getCard).mockResolvedValue({ ...mockCard, labels: [] });
        await getCardAction('card123');
        const calls = consoleSpy.mock.calls.map((c: any[]) => c[0]);
        expect(calls.some((s: string) => s.startsWith('Labels:'))).toBe(false);
    });
});

describe('addLabelAction', () => {
    let consoleSpy: ReturnType<typeof vi.spyOn>;

    beforeEach(() => {
        vi.resetAllMocks();
        consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
    });

    it('calls addLabel with correct args and prints success', async () => {
        vi.mocked(addLabel).mockResolvedValue(undefined);
        await addLabelAction('card123', 'label456');
        expect(addLabel).toHaveBeenCalledWith('card123', 'label456');
        expect(consoleSpy).toHaveBeenCalledWith('Label label456 added to card card123');
    });
});

describe('updateDescAction', () => {
    let consoleSpy: ReturnType<typeof vi.spyOn>;

    beforeEach(() => {
        vi.resetAllMocks();
        consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
    });

    it('calls updateDescription with correct args and prints success', async () => {
        vi.mocked(updateDescription).mockResolvedValue(undefined);
        await updateDescAction('card123', 'new desc');
        expect(updateDescription).toHaveBeenCalledWith('card123', 'new desc');
        expect(consoleSpy).toHaveBeenCalledWith('Description updated for card card123');
    });
});

describe('getAttachmentsAction', () => {
    let consoleSpy: ReturnType<typeof vi.spyOn>;

    beforeEach(() => {
        vi.resetAllMocks();
        consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
    });

    it('calls getAttachments and prints each attachment', async () => {
        vi.mocked(getAttachments).mockResolvedValue([mockAttachment]);
        await getAttachmentsAction('card123');
        expect(getAttachments).toHaveBeenCalledWith('card123');
        expect(consoleSpy).toHaveBeenCalledWith('att456  file.png  [image/png]  https://example.com/file.png');
    });
});

describe('downloadAttachmentAction', () => {
    let consoleSpy: ReturnType<typeof vi.spyOn>;
    let errorSpy: ReturnType<typeof vi.spyOn>;
    let exitSpy: ReturnType<typeof vi.spyOn>;

    beforeEach(() => {
        vi.resetAllMocks();
        consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
        errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
        exitSpy = vi.spyOn(process, 'exit').mockImplementation((() => {}) as never);
    });

    it('finds attachment and calls downloadAttachment', async () => {
        vi.mocked(getAttachments).mockResolvedValue([mockAttachment]);
        vi.mocked(downloadAttachment).mockResolvedValue('/tmp/file.png');
        await downloadAttachmentAction('card123', 'att456', '/tmp');
        expect(downloadAttachment).toHaveBeenCalledWith('card123', mockAttachment, '/tmp');
        expect(consoleSpy).toHaveBeenCalledWith('Downloaded: /tmp/file.png');
    });

    it('prints error and exits when attachment not found', async () => {
        vi.mocked(getAttachments).mockResolvedValue([mockAttachment]);
        await downloadAttachmentAction('card123', 'nonexistent', '/tmp');
        expect(errorSpy).toHaveBeenCalledWith('Attachment nonexistent not found on card card123');
        expect(exitSpy).toHaveBeenCalledWith(1);
    });
});
