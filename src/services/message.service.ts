import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { MessageType } from '../enums/message-type.enum';
import { Message } from '../app/models/message.interface';

@Injectable({
  // 'root' означает, что сервис создаётся в единственном экземпляре (singleton) на всё приложение
  providedIn: 'root',
})
export class MessageService {
    private lastId = 0;
    
    private readonly timers = new Map<number, ReturnType<typeof setTimeout>>();

    private readonly messagesSubject = new BehaviorSubject<Message[]>([]);

    public readonly messages$: Observable<Message[]> = this.messagesSubject.asObservable();

    public addMessage(type: MessageType, content: string): void {
        const id = ++this.lastId;
        const message : Message = { id,type,content};
        const updated = [message, ...this.messagesSubject.value];
        this.messagesSubject.next(updated);
        const timerId = setTimeout(() => {
            this.closeMessage(id);
        }, 5000);
        this.timers.set(id, timerId);
    }

    public closeMessage(id: number): void {
        const timerId = this.timers.get(id);

        if (timerId !== undefined) {
            clearTimeout(timerId);
            this.timers.delete(id);
        }

        const filtered = this.messagesSubject.value.filter((msg) => msg.id !== id);

        
        this.messagesSubject.next(filtered);
    }

    public showWarn(content: string): void{
        this.addMessage(MessageType.Warn, content)
    }

    public showInfo(content: string): void{
        this.addMessage(MessageType.Info, content)
    }

    public showError(content: string): void{
        this.addMessage(MessageType.Error, content)
    }

    public showSuccess(content: string): void{
        this.addMessage(MessageType.Success, content)
    }
    
}


