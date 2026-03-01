import type { ICustomMention } from '@rocket.chat/core-typings';
import type { ICustomMentionsModel } from '@rocket.chat/model-typings';
import type { Db, FindCursor, FindOptions, UpdateResult, DeleteResult, Filter, InsertOneResult } from 'mongodb';

import { BaseRaw } from './BaseRaw';

export class CustomMentionsRaw extends BaseRaw<ICustomMention> implements ICustomMentionsModel {
	constructor(db: Db) {
		super(db, 'custom_mentions');
	}

	protected override modelIndexes(): Array<any> {
		return [
			{ key: { roomId: 1, name: 1 }, unique: true },
			{ key: { roomId: 1 } },
			{ key: { memberIds: 1 } },
		];
	}

	findByRoomId(roomId: string, options?: FindOptions<ICustomMention>): FindCursor<ICustomMention> {
		return this.find({ roomId }, options);
	}

	findOneByRoomIdAndName(roomId: string, name: string, options?: FindOptions<ICustomMention>): Promise<ICustomMention | null> {
		return this.findOne({ roomId, name: name.toLowerCase() }, options);
	}

	async createCustomMention(data: Omit<ICustomMention, '_id' | '_updatedAt'>): Promise<InsertOneResult<ICustomMention>> {
		const result = await this.insertOne({
			...data,
			name: data.name.toLowerCase(),
			createdAt: new Date(),
			updatedAt: new Date(),
		} as ICustomMention);

		return result;
	}

	async updateMembers(mentionId: string, memberIds: string[]): Promise<UpdateResult> {
		return this.updateOne(
			{ _id: mentionId },
			{
				$set: {
					memberIds,
					updatedAt: new Date(),
				},
			},
		);
	}

	async deleteCustomMention(mentionId: string): Promise<DeleteResult> {
		return this.deleteOne({ _id: mentionId });
	}

	async isNameAvailable(roomId: string, name: string, excludeId?: string): Promise<boolean> {
		const query: Filter<ICustomMention> = {
			roomId,
			name: name.toLowerCase(),
		};

		if (excludeId) {
			query._id = { $ne: excludeId } as any;
		}

		const count = await this.col.countDocuments(query);
		return count === 0;
	}

	async removeUserFromRoomMentions(roomId: string, userId: string): Promise<void> {
		await this.updateMany(
			{ roomId, memberIds: userId },
			{
				$pull: { memberIds: userId },
				$set: { updatedAt: new Date() },
			},
		);
	}
}
