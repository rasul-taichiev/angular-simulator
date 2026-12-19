import { Component, inject } from '@angular/core';
import { MessageService } from '../../services/message.service';
import { AsyncPipe, TitleCasePipe } from '@angular/common';

@Component({
    selector: 'app-message',
    imports: [AsyncPipe, TitleCasePipe],
    templateUrl: './message.component.html',
    styleUrl: './message.component.scss',
})
export class MessageComponent {
    protected readonly messageService = inject(MessageService);
}
