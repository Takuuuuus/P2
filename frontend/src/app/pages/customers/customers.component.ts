import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CustomerService } from '../../services/customer.service';
import { Customer } from '../../models/models';

@Component({
    selector: 'app-customers',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
    <div class="page-container">
      <div class="page-header">
        <h1>Customers</h1>
        <button class="btn btn-primary" (click)="openModal()">
          <span>+</span> New Customer
        </button>
      </div>

      <div class="glass-card" style="padding: 0; overflow-x: auto;">
        <table class="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Customer Name</th>
              <th>Contact Info</th>
              <th>Address</th>
              <th>Orders Count</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let customer of customers">
              <td style="font-weight: 500;">CUST-{{ customer.id }}</td>
              <td>
                <div style="display: flex; align-items: center; gap: 10px;">
                  <div style="width: 32px; height: 32px; border-radius: 50%; background: var(--gradient-1); display: flex; align-items: center; justify-content: center; font-weight: 600; color: white; font-size: 13px;">
                    {{ customer.firstName.charAt(0) }}{{ customer.lastName.charAt(0) }}
                  </div>
                  <div style="font-weight: 500; color: var(--text-primary)">
                    {{ customer.firstName }} {{ customer.lastName }}
                  </div>
                </div>
              </td>
              <td>
                <div style="font-size: 13px; margin-bottom: 2px;">✉️ {{ customer.email }}</div>
                <div style="font-size: 13px; color: var(--text-muted);" *ngIf="customer.phone">📞 {{ customer.phone }}</div>
              </td>
              <td style="max-width: 250px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                {{ customer.address || 'N/A' }}
              </td>
              <td>
                <span class="badge badge-active">{{ customer.orderCount || 0 }} Orders</span>
              </td>
              <td>
                <div class="flex gap-2">
                  <button class="btn-icon" (click)="editCustomer(customer)" title="Edit">✎</button>
                  <button class="btn-icon" style="color: var(--accent-red); border-color: rgba(239, 68, 68, 0.2);" (click)="deleteCustomer(customer.id!)" title="Delete">🗑</button>
                </div>
              </td>
            </tr>
            <tr *ngIf="customers.length === 0">
              <td colspan="6" class="text-center" style="padding: 40px;">No customers found</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Modal -->
      <div class="modal-overlay" *ngIf="isModalOpen">
        <div class="modal-content">
          <div class="modal-header">
            <h2>{{ isEditing ? 'Edit Customer' : 'New Customer' }}</h2>
            <button class="modal-close" (click)="closeModal()">×</button>
          </div>
          
          <div class="flex gap-3">
            <div class="form-group" style="flex: 1;">
              <label>First Name</label>
              <input type="text" class="form-control" [(ngModel)]="currentCustomer.firstName">
            </div>
            <div class="form-group" style="flex: 1;">
              <label>Last Name</label>
              <input type="text" class="form-control" [(ngModel)]="currentCustomer.lastName">
            </div>
          </div>
          
          <div class="form-group">
            <label>Email Address</label>
            <input type="email" class="form-control" [(ngModel)]="currentCustomer.email">
          </div>
          
          <div class="form-group">
            <label>Phone Number</label>
            <input type="text" class="form-control" [(ngModel)]="currentCustomer.phone">
          </div>
          
          <div class="form-group">
            <label>Full Address</label>
            <textarea class="form-control" [(ngModel)]="currentCustomer.address" style="min-height: 60px;"></textarea>
          </div>
          
          <div class="modal-footer">
            <button class="btn btn-secondary" (click)="closeModal()">Cancel</button>
            <button class="btn btn-primary" (click)="saveCustomer()">Save Customer</button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class CustomersComponent implements OnInit {
    customers: Customer[] = [];

    isModalOpen = false;
    isEditing = false;

    currentCustomer: Customer = {
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: ''
    };

    constructor(private customerService: CustomerService) { }

    ngOnInit() {
        this.loadCustomers();
    }

    loadCustomers() {
        this.customerService.getAll().subscribe(data => this.customers = data);
    }

    openModal() {
        this.isEditing = false;
        this.currentCustomer = { firstName: '', lastName: '', email: '', phone: '', address: '' };
        this.isModalOpen = true;
    }

    editCustomer(customer: Customer) {
        this.isEditing = true;
        this.currentCustomer = { ...customer };
        this.isModalOpen = true;
    }

    closeModal() {
        this.isModalOpen = false;
    }

    saveCustomer() {
        if (this.isEditing && this.currentCustomer.id) {
            this.customerService.update(this.currentCustomer.id, this.currentCustomer).subscribe(() => {
                this.loadCustomers();
                this.closeModal();
            });
        } else {
            this.customerService.create(this.currentCustomer).subscribe(() => {
                this.loadCustomers();
                this.closeModal();
            });
        }
    }

    deleteCustomer(id: number) {
        if (confirm('Are you sure you want to delete this customer?')) {
            this.customerService.delete(id).subscribe(() => {
                this.loadCustomers();
            });
        }
    }
}
