import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { AdminService, Placement } from './admin.service';

describe('AdminService', () => {
  let service: AdminService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AdminService]
    });
    service = TestBed.inject(AdminService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch placements (GET)', () => {
    const dummyPlacements: Placement[] = [
      {
        id: 1,
        studentName: 'Alice',
        companyName: 'Google',
        jobRole: 'SDE',
        packageOffered: 12,
        location: 'Bangalore',
        placementDate: '2025-09-15'
      },
      {
        id: 2,
        studentName: 'Bob',
        companyName: 'Amazon',
        jobRole: 'Data Analyst',
        packageOffered: 10,
        location: 'Hyderabad',
        placementDate: '2025-09-16'
      }
    ];

    service.getPlacements().subscribe((placements) => {
      expect(placements.length).toBe(2);
      expect(placements).toEqual(dummyPlacements);
    });

    const req = httpMock.expectOne('http://localhost:3000/placements');
    expect(req.request.method).toBe('GET');
    req.flush(dummyPlacements);
  });

  it('should register a new placement (POST)', () => {
    const newPlacement: Placement = {
      studentName: 'Charlie',
      companyName: 'Microsoft',
      jobRole: 'Intern',
      packageOffered: 6,
      location: 'Noida',
      placementDate: '2025-09-20'
    };

    service.registerPlacement(newPlacement).subscribe((placement) => {
      expect(placement.studentName).toBe('Charlie');
      expect(placement.companyName).toBe('Microsoft');
    });

    const req = httpMock.expectOne('http://localhost:3000/placements');
    expect(req.request.method).toBe('POST');
    req.flush({ ...newPlacement, id: 3 });
  });

  it('should delete placement by id (DELETE)', () => {
    const placementId = 1;

    service.deletePlacement(placementId).subscribe((resp) => {
      expect(resp).toBeTruthy();
    });

    const req = httpMock.expectOne(`http://localhost:3000/placements/${placementId}`);
    expect(req.request.method).toBe('DELETE');
    req.flush({});
  });

  it('should update placement (PUT)', () => {
    const updatedPlacement: Placement = {
      id: 1,
      studentName: 'Alice Updated',
      companyName: 'Google',
      jobRole: 'SDE II',
      packageOffered: 15,
      location: 'Bangalore',
      placementDate: '2025-09-19'
    };

    service.updatePlacement(updatedPlacement).subscribe((placement) => {
      expect(placement.studentName).toBe('Alice Updated');
      expect(placement.jobRole).toBe('SDE II');
      expect(placement.packageOffered).toBe(15);
    });

    const req = httpMock.expectOne(`http://localhost:3000/placements/${updatedPlacement.id}`);
    expect(req.request.method).toBe('PUT');
    req.flush(updatedPlacement);
  });
});
