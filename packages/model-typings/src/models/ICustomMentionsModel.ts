import type { ICustomMention } from '@rocket.chat/core-typings';
import type { FindCursor, FindOptions, UpdateResult, DeleteResult, InsertOneResult } from 'mongodb';

import type { IBaseModel } from './IBaseModel';

export interface ICustomMentionsModel extends IBaseModel<ICustomMention> {
	findByRoomId(roomId: string, options?: FindOptions<ICustomMention>): FindCursor<ICustomMention>;

	findOneByRoomIdAndName(roomId: string, name: string, options?: FindOptions<ICustomMention>): Promise<ICustomMention | null>;

	createCustomMention(data: Omit<ICustomMention, '_id' | '_updatedAt'>): Promise<InsertOneResult<ICustomMention>>;

	updateMembers(mentionId: string, memberIds: string[]): Promise<UpdateResult>;

	deleteCustomMention(mentionId: string): Promise<DeleteResult>;

	isNameAvailable(roomId: string, name: string, excludeId?: string): Promise<boolean>;

	removeUserFromRoomMentions(roomId: string, userId: string): Promise<void>;
}
