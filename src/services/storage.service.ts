import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })

export class StorageService {

    public setItem<T>(key: string, value: T): void {
        try {
            const serializedValue = JSON.stringify(value);
            localStorage.setItem(key, serializedValue);
        }
        catch (error) {
            console.error('Ошибка при записи в localStorage:', error);
        }
    }

    public getItem<T>(key: string): T | null {
        const item = localStorage.getItem(key);
        if (item === null) {
            return null;
        }
        try {
            return JSON.parse(item) as T;
        }
        catch (error) {
            console.error('Ошибка при получении элемента:', error);
            return null;
        }
    }

    public removeItem(key: string): void {
        try {
            localStorage.removeItem(key);
        }
        catch (error) {
            console.error('Ошибка при удалении элемента:', error);
        }
    }

    public clear () {
        try {
            localStorage.clear();
        }
        catch (error) {
            console.error('Ошибка при чистке:', error);
        }
    }

}