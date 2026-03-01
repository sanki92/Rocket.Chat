import { Box } from '@rocket.chat/fuselage';
import { OptionAvatar, OptionColumn, OptionContent, OptionInput } from '@rocket.chat/fuselage';
import type { ICustomMention } from '@rocket.chat/core-typings';
import { useTranslation } from 'react-i18next';

export type ComposerBoxPopupCustomMentionProps = ICustomMention & {
	variant?: 'small' | 'large';
};

export function ComposerBoxPopupCustomMention({ name, description, memberIds, variant }: ComposerBoxPopupCustomMentionProps) {
	const { t } = useTranslation();

	return (
		<>
			<OptionAvatar>
				<Box display='flex' alignItems='center' justifyContent='center' fontSize='x20'>
					👥
				</Box>
			</OptionAvatar>
			<OptionContent>
				<Box display='flex' alignItems='baseline' gap={4}>
					<strong>@{name}</strong>
					<Box fontScale='c1' color='hint'>
						(Custom Mention)
					</Box>
				</Box>
				{variant === 'large' && description && (
					<Box fontScale='c1' color='hint'>
						{description}
					</Box>
				)}
			</OptionContent>
			{variant === 'large' && (
				<OptionColumn>
					<OptionInput>{memberIds.length} members</OptionInput>
				</OptionColumn>
			)}
		</>
	);
}

export default ComposerBoxPopupCustomMention;
