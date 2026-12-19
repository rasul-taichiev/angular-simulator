import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { differentColor } from '../enums/Color';
import { Collection } from './collection';
import { FormsModule } from '@angular/forms';
import { PopularPaths } from '../PopularPaths';
import { TourBlogs } from '../TourBlogs';
import { MessageService } from '../services/message.service';
import { MessageType } from '../enums/message-type.enum';
import { Message } from './models/message.interface';
import { StorageService } from '../services/storage.service';
import { Router, RouterOutlet } from '@angular/router';
import { FooterComponent } from './footer/footer.component';
import { HeaderComponent } from './header/header.component';
import { MessageComponent } from './message/message.component';

@Component({
    selector: 'app-root',
    imports: [CommonModule, FormsModule, RouterOutlet, FooterComponent, HeaderComponent, MessageComponent],
    templateUrl: './app.component.html',
    styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit, OnDestroy {
    public lastVisitDate: string | null = '';
    public visitCount: string | null = null;
    public count: number = 0;
    public selectedLocation: string = '';
    public selectedDate: string = '';
    public participantsCount: any = null;
    public currentColor: differentColor = differentColor.BLUE;
    public currentDateTime: string = '';
    private timerId: ReturnType<typeof setInterval> | null = null;
    public clickCount: number = 0;
    public isTimerVisible: boolean = true;
    public liveInputText: string = '';
    public isLoading: boolean = true;
    private loadingTimeoutId: ReturnType<typeof setTimeout> | null = null;
    protected readonly messageService = inject(MessageService);
    private readonly storageService = inject(StorageService);
    router = inject(Router);

    constructor() {
        this.saveVisitCount();
    }

    public get isFormInvalid(): boolean {
        const participants = Number(this.participantsCount);

        return (
            !this.selectedLocation ||
            !this.selectedDate ||
            this.participantsCount === null ||
            this.participantsCount === '' ||
            isNaN(participants) ||
            participants < 4
        );
    }

    ngOnInit() {
        // Timer
        this.updateDateTime();
        this.timerId = setInterval(() => {
            this.updateDateTime();
        }, 1000);

        this.loadingTimeoutId = setTimeout(() => {
            this.isLoading = false;
        }, 2000);

        this.lastVisitDate = this.storageService.getItem<string>('lastVisit');
        const currentDate = new Date().toLocaleString();
        this.storageService.setItem('lastVisit', currentDate);
        // Вывод даты последнего визита
        console.log('Дата последнего визита:', this.lastVisitDate);

        // Вывод текущего цвета
        console.log('Текущий цвет:', this.currentColor);

        // Вывод результата работы метода getColor
        console.log('Результат проверки цвета:', this.getColor(this.currentColor));

        // --- Проверка нашей коллекции ---
        const boots = ['nike', 'adidas', 'puma'];
        const bootsList = new Collection<string>();
        bootsList.collection = boots;

        console.log(bootsList.getAllElements());
        console.log(bootsList.getOneElement(2));
        bootsList.replaceElement(1, 'li-ning');
        bootsList.deleteElement(1);
        console.log(bootsList.getAllElements());
        bootsList.clearCollection();

        // --- Проверка второй коллекции ---
        const prices = [1500, 2300, 4100];
        const pricesList = new Collection<number>();
        pricesList.collection = prices;

        console.log('Вторая коллекция:', pricesList.getAllElements());
        console.log('Элемент по индексу 0:', pricesList.getOneElement(0));
        pricesList.replaceElement(2, 5000);
        console.log('После замены:', pricesList.getAllElements());
        pricesList.deleteElement(0);
        console.log('После удаления:', pricesList.getAllElements());
        pricesList.clearCollection();
    }

    public onSearch(event: Event) {
        event.preventDefault();

        // Здесь твоя логика поиска тура
        console.log('Поиск запущен:', {
            location: this.selectedLocation,
            date: this.selectedDate,
            participants: this.participantsCount,
        });
    }

    public getColor(color: differentColor): boolean {
        if (
            color === differentColor.BLUE ||
            color === differentColor.RED ||
            color === differentColor.GREEN
        ) {
            return true;
        }
        return false;
    }

    public saveVisitCount() {
        this.count = Number(this.storageService.getItem<string>('visitCount'));
        this.count++;
        this.storageService.setItem<string>('visitCount', String(this.count));
    }

    public updateDateTime(): void {
        this.currentDateTime = new Date().toLocaleString('ru-RU');
    }

    public ngOnDestroy(): void {
        if (this.timerId !== null) {
            clearInterval(this.timerId);
        }
        if (this.loadingTimeoutId !== null) {
            clearTimeout(this.loadingTimeoutId);
        }
    }

    public increment(): void {
        this.clickCount++;
    }

    public decrement(): void {
        if (this.clickCount > 0) {
            this.clickCount--;
        }
    }
    public toggleTimer(): void {
        this.isTimerVisible = !this.isTimerVisible;
    }

    protected onConsultationClick(): void {
        this.messageService.showInfo('Заявка на консультацию открыта');
    }

    protected onTourProgramClick(): void {
        this.messageService.showSuccess('Программа тура загружена');
    }

    protected onProgramPriceClick(): void {
        this.messageService.showWarn('Программа недоступна');
    }

    protected onRatingDirectionsClick(): void {
        this.messageService.showSuccess('Направления получены');
    }

    redirectToUsersPage() {
        this.router.navigate(["/users"]);
    }

    popularPaths: PopularPaths[] = [
        {
            id: 1,
            title: 'Озеро возле гор',
            description: 'романтическое приключение',
            price: '480 $',
            photo: 'water-mountain',
            stars: 4.9,
        },
        {
            id: 2,
            title: 'Ночь в горах',
            description: 'в компании друзей',
            price: '500 $',
            photo: 'sky-mountain',
            stars: 4.5,
        },
        {
            id: 3,
            title: 'Растяжка в горах',
            description: 'для тех, кто забоится о себе',
            price: '230 $',
            photo: 'rock-mountain',
            stars: 5.0,
        },
    ];

    tourBlogs: TourBlogs[] = [
        {
            id: 1,
            title: 'Красивая Италия, какая она в реальности?',
            description:
                'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
            date: '01/04/2023',
            photo: 'tour-italy',
        },
        {
            id: 2,
            title: 'Долой сомнения! Весь мир открыт для вас!',
            description:
                'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации ... независимые способы реализации соответствующих...',
            date: '01/04/2023',
            photo: 'open-world',
        },
        {
            id: 3,
            title: 'Как подготовиться к путешествию в одиночку?',
            description: 'Для современного мира базовый вектор развития предполагает.',
            date: '01/04/2023',
            photo: 'tour-prepare',
        },
        {
            id: 4,
            title: 'Индия ... летим?',
            description: 'Для современного мира базовый.',
            date: '01/04/2023',
            photo: 'tour-india',
        },
    ];
}
