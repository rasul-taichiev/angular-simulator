import { MessageType } from '../../enums/message-type.enum';

export interface Message {
    id: number;
    type: MessageType;
    content: string;
}
