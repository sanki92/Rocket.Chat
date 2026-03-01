import type { ICustomMention } from '@rocket.chat/core-typings';

export type CustomMentionsEndpoints = {
	'/v1/custom-mentions.create': {
		POST: (params: {
			roomId: string;
			name: string;
			description?: string;
			memberIds: string[];
		}) => {
			customMention: ICustomMention;
		};
	};

	'/v1/custom-mentions.list': {
		GET: (params: { roomId: string }) => {
			customMentions: ICustomMention[];
		};
	};

	'/v1/custom-mentions.get': {
		GET: (params: { mentionId: string }) => {
			customMention: ICustomMention;
		};
	};
};
