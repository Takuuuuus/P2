import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OrderService } from '../../services/order.service';
import { Order } from '../../models/models';

@Component({
    selector: 'app-orders',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
    <div class="page-container">
      <div class="page-header">
        <h1>Orders</h1>
      </div>

      <div class="glass-card" style="padding: 0; overflow-x: auto;">
        <table class="data-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Status</th>
              <th>Total Amount</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <ng-container *ngFor="let order of orders">
              <tr>
                <td style="font-weight: 500;">#{{ order.id }}</td>
                <td>{{ order.customerName || 'Unknown Customer' }}</td>
                <td>{{ order.orderDate | date:'medium' }}</td>
                <td>
                  <span class="badge" [ngClass]="'badge-' + order.status.toLowerCase()">{{ order.status }}</span>
                </td>
                <td style="font-weight: 600; color: var(--accent-green);">\${{ order.totalAmount | number:'1.2-2' }}</td>
                <td>
                  <div class="flex gap-2">
                    <button class="btn btn-secondary btn-sm" (click)="toggleDetails(order.id!)">
                      {{ expandedOrderId === order.id ? 'Hide Details' : 'View Details' }}
                    </button>
                    
                    <select class="form-control" style="width: auto; padding: 4px 24px 4px 8px; font-size: 12px; height: 30px;"
                            [ngModel]="order.status" (ngModelChange)="updateStatus(order, $event)">
                      <option value="PENDING">Pending</option>
                      <option value="CONFIRMED">Confirmed</option>
                      <option value="SHIPPED">Shipped</option>
                      <option value="DELIVERED">Delivered</option>
                      <option value="CANCELLED">Cancelled</option>
                    </select>
                  </div>
                </td>
              </tr>
              <!-- Expanded details row -->
              <tr *ngIf="expandedOrderId === order.id">
                <td colspan="6" style="padding: 0;">
                  <div style="padding: 24px; background: rgba(0,0,0,0.2); border-bottom: 1px solid var(--border-glass);">
                    <h4 style="margin-top: 0; margin-bottom: 16px; color: var(--text-primary); font-size: 14px;">Order Items ({{ order.items.length }})</h4>
                    
                    <table class="data-table" style="background: var(--bg-secondary); border-radius: var(--radius-sm); border: 1px solid var(--border-glass);">
                      <thead>
                        <tr>
                          <th style="padding: 10px;">Product Name</th>
                          <th style="padding: 10px; width: 100px; text-align: center;">Quantity</th>
                          <th style="padding: 10px; width: 150px; text-align: right;">Unit Price</th>
                          <th style="padding: 10px; width: 150px; text-align: right;">Subtotal</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr *ngFor="let item of order.items">
                          <td style="padding: 10px;">{{ item.productName }}</td>
                          <td style="padding: 10px; text-align: center;">{{ item.quantity }}</td>
                          <td style="padding: 10px; text-align: right;">\${{ item.unitPrice | number:'1.2-2' }}</td>
                          <td style="padding: 10px; text-align: right; font-weight: 600;">\${{ (item.unitPrice * item.quantity) | number:'1.2-2' }}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </td>
              </tr>
            </ng-container>
            <tr *ngIf="orders.length === 0">
              <td colspan="6" class="text-center" style="padding: 40px;">No orders found</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `
})
export class OrdersComponent implements OnInit {
    orders: Order[] = [];
    expandedOrderId: number | null = null;

    constructor(private orderService: OrderService) { }

    ngOnInit() {
        this.loadOrders();
    }

    loadOrders() {
        this.orderService.getAll().subscribe(data => this.orders = data);
    }

    toggleDetails(id: number) {
        if (this.expandedOrderId === id) {
            this.expandedOrderId = null;
        } else {
            this.expandedOrderId = id;
        }
    }

    updateStatus(order: Order, newStatus: string) {
        if (confirm(`Change order #${order.id} status to ${newStatus}?`)) {
            this.orderService.updateStatus(order.id!, newStatus).subscribe(() => {
                this.loadOrders();
            });
        } else {
            // Refresh to revert select element if cancelled
            this.loadOrders();
        }
    }
}
