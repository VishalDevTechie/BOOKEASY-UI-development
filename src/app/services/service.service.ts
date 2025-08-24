import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Service } from './services.model';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class ServiceService {

  private baseUrl = 'http://localhost:8080/api/services';

  constructor(private http: HttpClient) { }

  getAll(): Observable<Service[]>  {
    return this.http.get<Service[]>(this.baseUrl);
  }

  getById(id: string) {
    return this.http.get<Service>(`${this.baseUrl}/${id}`);
  }

  create(service: Service) {
    return this.http.post<Service>(this.baseUrl, service);
  }

  update(id: string, service: Service) {
    return this.http.put(`${this.baseUrl}/${id}`, service);
  }

  delete(id: string) {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
