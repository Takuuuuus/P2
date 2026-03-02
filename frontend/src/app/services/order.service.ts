import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Order } from '../models/models';

@Injectable({ providedIn: 'root' })
export class OrderService {
    private apiUrl = 'http://localhost:8080/api/orders';

    constructor(private http: HttpClient) { }

    getAll(): Observable<Order[]> {
        return this.http.get<Order[]>(this.apiUrl);
    }

    getById(id: number): Observable<Order> {
        return this.http.get<Order>(`${this.apiUrl}/${id}`);
    }

    getByCustomer(customerId: number): Observable<Order[]> {
        return this.http.get<Order[]>(`${this.apiUrl}/customer/${customerId}`);
    }

    create(order: Order): Observable<Order> {
        return this.http.post<Order>(this.apiUrl, order);
    }

    updateStatus(id: number, status: string): Observable<Order> {
        return this.http.patch<Order>(`${this.apiUrl}/${id}/status`, { status });
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
