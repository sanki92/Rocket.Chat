import { useEndpoint } from '@rocket.chat/ui-contexts';
import { useQuery } from '@tanstack/react-query';

export function useCustomMentionsSuggestions(roomId: string | undefined, filter: string) {
	const getCustomMentions = useEndpoint('GET', '/v1/custom-mentions.list');

	return useQuery(
		['custom-mentions-suggestions', roomId, filter],
		async () => {
			if (!roomId) {
				return [];
			}

			const { customMentions } = await getCustomMentions({ roomId });

			if (!filter) {
				return customMentions;
			}

			return customMentions.filter((mention) => mention.name.toLowerCase().includes(filter.toLowerCase()));
		},
		{
			enabled: Boolean(roomId),
			staleTime: 60000, 
		},
	);
}
