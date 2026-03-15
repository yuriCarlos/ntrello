import fs from 'node:fs';
import path from 'node:path';
import { pipeline } from 'node:stream/promises';
import { api } from '@/trello-api/api';
import type { Card, Label, Attachment } from '@/trello-api/types';

export async function getCard(cardId: string): Promise<Card> {
    const response = await api.get<Card>(`/1/cards/${cardId}`, {
        params: { fields: 'id,name,desc,labels,idList,idBoard' }
    });
    const { id, name, desc, labels, idList, idBoard } = response.data;
    return { id, name, desc, idList, idBoard, ...(labels !== undefined && { labels }) };
}

export async function addLabel(cardId: string, labelId: string): Promise<void> {
    await api.post(`/1/cards/${cardId}/idLabels`, { value: labelId });
}

export async function updateDescription(cardId: string, desc: string): Promise<void> {
    await api.put(`/1/cards/${cardId}`, { desc });
}

export async function getAttachments(cardId: string): Promise<Attachment[]> {
    const response = await api.get<Attachment[]>(`/1/cards/${cardId}/attachments`);
    return response.data.map(({ id, name, url, mimeType, isUpload }) => ({ id, name, url, mimeType, isUpload }));
}

export async function downloadAttachment(cardId: string, attachment: Attachment, destDir: string): Promise<string> {
    const response = await api.get(`/1/cards/${cardId}/attachments/${attachment.id}/download/${encodeURIComponent(attachment.name)}`, {
        responseType: 'stream'
    });
    const destPath = path.join(destDir, attachment.name);
    await pipeline(response.data, fs.createWriteStream(destPath));
    return destPath;
}

export type { Card, Label, Attachment };
