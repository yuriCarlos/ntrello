import { Command } from 'commander';
import { getCard, addLabel, updateDescription, getAttachments, downloadAttachment } from '@/trello-api/cards-api';
import process from 'node:process';

export async function getCardAction(cardId: string): Promise<void> {
    const card = await getCard(cardId);
    console.log(`ID:    ${card.id}`);
    console.log(`Name:  ${card.name}`);
    console.log(`List:  ${card.idList}`);
    console.log(`Board: ${card.idBoard}`);
    console.log(`Desc:  ${card.desc}`);
    if (card.labels && card.labels.length > 0) {
        const labelStr = card.labels.map(l => `${l.name} (${l.color})`).join(', ');
        console.log(`Labels: ${labelStr}`);
    }
}

export async function addLabelAction(cardId: string, labelId: string): Promise<void> {
    await addLabel(cardId, labelId);
    console.log(`Label ${labelId} added to card ${cardId}`);
}

export async function updateDescAction(cardId: string, description: string): Promise<void> {
    await updateDescription(cardId, description);
    console.log(`Description updated for card ${cardId}`);
}

export async function getAttachmentsAction(cardId: string): Promise<void> {
    const attachments = await getAttachments(cardId);
    attachments.forEach(a => console.log(`${a.id}  ${a.name}  [${a.mimeType}]  ${a.url}`));
}

export async function downloadAttachmentAction(cardId: string, attachmentId: string, destDir: string): Promise<void> {
    const attachments = await getAttachments(cardId);
    const attachment = attachments.find(a => a.id === attachmentId);
    if (!attachment) {
        console.error(`Attachment ${attachmentId} not found on card ${cardId}`);
        process.exit(1);
    }
    const filePath = await downloadAttachment(cardId, attachment, destDir);
    console.log(`Downloaded: ${filePath}`);
}

export function createCardsCommand(): Command {
    const cards = new Command('cards').description('Manage Trello cards');

    cards.command('get <cardId>')
        .description('Get card details')
        .action(getCardAction);

    cards.command('add-label <cardId> <labelId>')
        .description('Add a label to a card')
        .action(addLabelAction);

    cards.command('update-desc <cardId> <description>')
        .description('Update card description')
        .action(updateDescAction);

    cards.command('attachments <cardId>')
        .description('List all attachments on a card')
        .action(getAttachmentsAction);

    cards.command('download-attachment <cardId> <attachmentId> [destDir]')
        .description('Download a card attachment to a local directory (defaults to current directory)')
        .action((cardId, attachmentId, destDir) => downloadAttachmentAction(cardId, attachmentId, destDir ?? process.cwd()));

    return cards;
}
