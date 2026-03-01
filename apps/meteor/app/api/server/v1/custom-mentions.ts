import { CustomMentions, Subscriptions, Users } from '@rocket.chat/models';
import { isCustomMentionsCreateProps, isCustomMentionsListProps } from '@rocket.chat/rest-typings';

import { API } from '../api';
import { hasPermissionAsync } from '../../../authorization/server/functions/hasPermission';

API.v1.addRoute(
	'custom-mentions.create',
	{
		authRequired: true,
	},
	{
		async post() {
			const { roomId, name, description, memberIds } = this.bodyParams;

			const subscription = await Subscriptions.findOneByRoomIdAndUserId(roomId, this.userId);
			if (!subscription) {
				return API.v1.failure('You must be in the room to create custom mentions');
			}

			if (!/^[a-z0-9_-]+$/i.test(name)) {
				return API.v1.failure('Invalid name format. Use only letters, numbers, hyphens, and underscores.');
			}

			const isAvailable = await CustomMentions.isNameAvailable(roomId, name);
			if (!isAvailable) {
				return API.v1.failure('A custom mention with this name already exists in this room');
			}

			const existingUser = await Users.findOneByUsername(name);
			if (existingUser) {
				return API.v1.failure('This name conflicts with an existing username');
			}

			if (!memberIds || memberIds.length === 0) {
				return API.v1.failure('At least one member is required');
			}

			const validMembers = await Users.find({ _id: { $in: memberIds } }).toArray();
			if (validMembers.length !== memberIds.length) {
				return API.v1.failure('Some member IDs are invalid');
			}

			const result = await CustomMentions.createCustomMention({
				name: name.toLowerCase(),
				description,
				roomId,
				memberIds,
				createdBy: {
					_id: this.userId,
					username: this.user.username,
				},
				createdAt: new Date(),
				updatedAt: new Date(),
			});

			const customMention = await CustomMentions.findOneById(result.insertedId);

			return API.v1.success({ customMention });
		},
	},
);

API.v1.addRoute(
	'custom-mentions.list',
	{
		authRequired: true,
	},
	{
		async get() {
			const { roomId } = this.queryParams;

			const subscription = await Subscriptions.findOneByRoomIdAndUserId(roomId, this.userId);
			if (!subscription) {
				return API.v1.failure('You must be in the room to view custom mentions');
			}

			const customMentions = await CustomMentions.findByRoomId(roomId).toArray();

			return API.v1.success({ customMentions });
		},
	},
);

API.v1.addRoute(
	'custom-mentions.get',
	{
		authRequired: true,
	},
	{
		async get() {
			const { mentionId } = this.queryParams;

			if (!mentionId) {
				return API.v1.failure('mentionId is required');
			}

			const customMention = await CustomMentions.findOneById(mentionId);
			if (!customMention) {
				return API.v1.notFound();
			}

			const subscription = await Subscriptions.findOneByRoomIdAndUserId(customMention.roomId, this.userId);
			if (!subscription) {
				return API.v1.failure('You must be in the room to view this custom mention');
			}

			return API.v1.success({ customMention });
		},
	},
);
