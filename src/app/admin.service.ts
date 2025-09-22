import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Placement {
  id?: number;
  studentName: string;
  companyName: string;
  jobRole: string;
  packageOffered: number;
  location: string;
  placementDate: string; // ISO string (yyyy-mm-dd)
}

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private API = "http://localhost:8080";  // ✅ Spring Boot backend

  constructor(private http: HttpClient) {}

  // Register new placement
  public registerPlacement(placementData: Placement): Observable<Placement> {
    return this.http.post<Placement>(`${this.API}/placements`, placementData);
  }

  // Get all placements
  public getPlacements(): Observable<Placement[]> {
    return this.http.get<Placement[]>(`${this.API}/placements`);
  }

  // Delete placement by ID
  public deletePlacement(id: number): Observable<any> {
    return this.http.delete(`${this.API}/placements/${id}`);
  }

  // Update placement
  public updatePlacement(placement: Placement): Observable<Placement> {
    return this.http.put<Placement>(`${this.API}/placements/${placement.id}`, placement);
  }
}
