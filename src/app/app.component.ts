import { Component, OnInit } from '@angular/core';
import { AdminService, Placement } from './admin.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'owner-module';   // ✅ for spec.ts test

  placements: Placement[] = [];
  placement: Placement = this.initPlacement();
  isEdit = false;
  loading = false;
  error: string | null = null;

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.fetchPlacements();
  }

  // Initialize empty placement
  initPlacement(): Placement {
    return {
      studentName: '',
      companyName: '',
      jobRole: '',
      packageOffered: 0,
      location: '',
      placementDate: ''
    };
  }

  // Fetch all placements
  fetchPlacements(): void {
    this.loading = true;
    this.adminService.getPlacements().subscribe({
      next: (data) => {
        this.placements = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching placements:', err);
        this.error = 'Failed to load placements';
        this.loading = false;
      }
    });
  }

  // Register or Update placement
  onSubmit(): void {
    if (this.isEdit && this.placement.id) {
      this.adminService.updatePlacement(this.placement).subscribe({
        next: (updated) => {
          const index = this.placements.findIndex(p => p.id === updated.id);
          if (index !== -1) this.placements[index] = updated;
          this.resetForm();
        },
        error: (err) => console.error('Error updating placement:', err)
      });
    } else {
      this.adminService.registerPlacement(this.placement).subscribe({
        next: (newPlacement) => {
          this.placements.push(newPlacement);
          this.resetForm();
        },
        error: (err) => console.error('Error registering placement:', err)
      });
    }
  }

  // Delete placement
  deletePlacement(id?: number): void {
    if (!id) return;
    this.adminService.deletePlacement(id).subscribe({
      next: () => {
        this.placements = this.placements.filter(p => p.id !== id);
      },
      error: (err) => console.error('Error deleting placement:', err)
    });
  }

  // Edit placement
  editPlacement(p: Placement): void {
    this.placement = { ...p }; // copy object
    this.isEdit = true;
  }

  // Reset form
  resetForm(): void {
    this.placement = this.initPlacement();
    this.isEdit = false;
  }
}
