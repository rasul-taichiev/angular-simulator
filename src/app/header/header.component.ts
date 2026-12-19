import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { NavItem } from '../models/nav-item.interface';

@Component({
    selector: 'app-header',
    imports: [RouterLink, RouterLinkActive],
    templateUrl: './header.component.html',
    styleUrl: './header.component.scss',
})
export class HeaderComponent {
    navItems: NavItem[] = [
        { id: 1, label: 'Главная', path: '' },
        { id: 2, label: 'Пользователи', path: '/users' },
    ];
}
