import { registerModel } from '@rocket.chat/models';

import { db } from '../../../server/database/utils';
import { CustomMentionsRaw } from '../../../../packages/models/src/models/CustomMentions';

registerModel('ICustomMentionsModel', new CustomMentionsRaw(db));
