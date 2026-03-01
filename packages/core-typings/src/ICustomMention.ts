import type { IRocketChatRecord } from './IRocketChatRecord';
import type { IUser } from './IUser';

export interface ICustomMention extends IRocketChatRecord {
	name: string;
	description?: string;
	roomId: string;
	memberIds: string[];
	createdBy: Pick<IUser, '_id' | 'username'>;
	createdAt: Date;
	updatedAt: Date;
}

export interface ICustomMentionSnapshot {
	mentionId: string;
	name: string;
	memberIds: string[];
	members: Array<{
		_id: string;
		username: string;
		name?: string;
	}>;
	capturedAt: Date;
}
