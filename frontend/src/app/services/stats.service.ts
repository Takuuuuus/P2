import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Stats } from '../models/models';

@Injectable({ providedIn: 'root' })
export class StatsService {
    private apiUrl = 'http://localhost:8080/api/stats';

    constructor(private http: HttpClient) { }

    getStats(): Observable<Stats> {
        return this.http.get<Stats>(this.apiUrl);
    }
}
