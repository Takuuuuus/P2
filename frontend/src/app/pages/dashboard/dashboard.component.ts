import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StatsService } from '../../services/stats.service';
import { OrderService } from '../../services/order.service';
import { Stats, Order } from '../../models/models';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="page-container">
      <div class="page-header">
        <h1>Dashboard</h1>
        <span class="header-date">{{ today }}</span>
      </div>

      <!-- Stats Cards -->
      <div class="stats-grid">
        <div class="stat-card" *ngFor="let stat of statCards; let i = index" [style.animation-delay]="i * 0.1 + 's'">
          <div class="stat-icon" [style.background]="stat.gradient">{{ stat.icon }}</div>
          <div class="stat-info">
            <span class="stat-label">{{ stat.label }}</span>
            <span class="stat-value">{{ stat.prefix }}{{ stat.value | number }}{{ stat.suffix }}</span>
          </div>
          <div class="stat-decoration" [style.background]="stat.gradient"></div>
        </div>
      </div>

      <!-- Charts Section -->
      <div class="charts-row">
        <div class="glass-card chart-card">
          <h3>Sales Overview</h3>
          <div class="chart-container">
            <canvas #salesChart></canvas>
            <div class="chart-bars">
              <div class="chart-bar" *ngFor="let bar of chartData; let i = index"
                   [style.height.%]="bar.height"
                   [style.animation-delay]="i * 0.05 + 's'"
                   [title]="bar.label + ': $' + bar.value">
                <span class="bar-label">{{ bar.label }}</span>
              </div>
            </div>
          </div>
        </div>
        <div class="glass-card info-card">
          <h3>Recent Orders</h3>
          <div class="recent-list">
            <div class="recent-item" *ngFor="let order of recentOrders">
              <div class="recent-info">
                <span class="recent-name">{{ order.customerName || 'Customer' }}</span>
                <span class="recent-date">{{ order.orderDate | date:'short' }}</span>
              </div>
              <div class="flex gap-2" style="align-items:center">
                <span class="badge" [ngClass]="'badge-' + order.status.toLowerCase()">{{ order.status }}</span>
                <span class="recent-amount">\${{ order.totalAmount | number:'1.2-2' }}</span>
              </div>
            </div>
            <div *ngIf="recentOrders.length === 0" class="empty-state">
              No orders yet
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
    styles: [`
    .header-date {
      color: var(--text-muted);
      font-size: 14px;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 20px;
      margin-bottom: 28px;
    }

    .stat-card {
      background: var(--bg-glass);
      backdrop-filter: blur(20px);
      border: 1px solid var(--border-glass);
      border-radius: var(--radius);
      padding: 24px;
      display: flex;
      align-items: center;
      gap: 16px;
      position: relative;
      overflow: hidden;
      animation: slideUp 0.5s ease-out forwards;
      opacity: 0;
      transition: var(--transition);
    }

    .stat-card:hover {
      transform: translateY(-4px);
      border-color: rgba(255,255,255,0.12);
      box-shadow: var(--shadow-lg);
    }

    .stat-decoration {
      position: absolute;
      top: -30px;
      right: -30px;
      width: 80px;
      height: 80px;
      border-radius: 50%;
      opacity: 0.08;
      filter: blur(20px);
    }

    .stat-icon {
      width: 48px;
      height: 48px;
      border-radius: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 22px;
    }

    .stat-info {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .stat-label {
      font-size: 13px;
      color: var(--text-muted);
      font-weight: 500;
    }

    .stat-value {
      font-size: 24px;
      font-weight: 700;
      color: var(--text-primary);
      animation: countUp 0.8s ease-out;
    }

    .charts-row {
      display: grid;
      grid-template-columns: 1.5fr 1fr;
      gap: 20px;
    }

    .chart-card, .info-card {
      padding: 24px;
    }

    .chart-card h3, .info-card h3 {
      font-size: 16px;
      font-weight: 600;
      margin-bottom: 20px;
      color: var(--text-primary);
    }

    .chart-container {
      height: 260px;
      position: relative;
    }

    .chart-bars {
      display: flex;
      align-items: flex-end;
      justify-content: space-around;
      height: 100%;
      padding: 0 8px;
      gap: 8px;
    }

    .chart-bar {
      flex: 1;
      max-width: 40px;
      background: var(--gradient-1);
      border-radius: 6px 6px 0 0;
      position: relative;
      min-height: 4px;
      animation: growUp 0.6s ease-out forwards;
      opacity: 0.85;
      cursor: pointer;
      transition: opacity 0.2s;
    }

    .chart-bar:hover {
      opacity: 1;
    }

    @keyframes growUp {
      from { height: 0% !important; }
    }

    .bar-label {
      position: absolute;
      bottom: -22px;
      left: 50%;
      transform: translateX(-50%);
      font-size: 10px;
      color: var(--text-muted);
      white-space: nowrap;
    }

    .recent-list {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .recent-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 0;
      border-bottom: 1px solid rgba(255,255,255,0.03);
    }

    .recent-item:last-child {
      border-bottom: none;
    }

    .recent-info {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .recent-name {
      font-size: 14px;
      font-weight: 500;
      color: var(--text-primary);
    }

    .recent-date {
      font-size: 12px;
      color: var(--text-muted);
    }

    .recent-amount {
      font-size: 14px;
      font-weight: 600;
      color: var(--accent-green);
    }

    .empty-state {
      text-align: center;
      color: var(--text-muted);
      padding: 40px;
      font-size: 14px;
    }

    @media (max-width: 1200px) {
      .stats-grid { grid-template-columns: repeat(2, 1fr); }
      .charts-row { grid-template-columns: 1fr; }
    }
  `]
})
export class DashboardComponent implements OnInit {
    stats: Stats = { totalProducts: 0, totalOrders: 0, revenue: 0, lowStockCount: 0 };
    statCards: any[] = [];
    recentOrders: Order[] = [];
    today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    chartData = [
        { label: 'Jan', value: 4200, height: 65 },
        { label: 'Feb', value: 3800, height: 55 },
        { label: 'Mar', value: 5100, height: 80 },
        { label: 'Apr', value: 4600, height: 70 },
        { label: 'May', value: 6200, height: 95 },
        { label: 'Jun', value: 5800, height: 88 },
        { label: 'Jul', value: 4900, height: 75 },
        { label: 'Aug', value: 5500, height: 85 },
        { label: 'Sep', value: 6100, height: 93 },
        { label: 'Oct', value: 5300, height: 82 },
        { label: 'Nov', value: 5900, height: 90 },
        { label: 'Dec', value: 6500, height: 100 },
    ];

    constructor(
        private statsService: StatsService,
        private orderService: OrderService
    ) { }

    ngOnInit() {
        this.statsService.getStats().subscribe({
            next: (data) => {
                this.stats = data;
                this.buildStatCards();
            },
            error: () => this.buildStatCards()
        });

        this.orderService.getAll().subscribe({
            next: (orders) => {
                this.recentOrders = orders.slice(0, 6);
            },
            error: () => { }
        });
    }

    buildStatCards() {
        this.statCards = [
            { icon: '📦', label: 'Total Products', value: this.stats.totalProducts, prefix: '', suffix: '', gradient: 'var(--gradient-1)' },
            { icon: '🛒', label: 'Total Orders', value: this.stats.totalOrders, prefix: '', suffix: '', gradient: 'var(--gradient-2)' },
            { icon: '💰', label: 'Revenue', value: this.stats.revenue, prefix: '$', suffix: '', gradient: 'var(--gradient-3)' },
            { icon: '⚠️', label: 'Low Stock', value: this.stats.lowStockCount, prefix: '', suffix: '', gradient: 'var(--gradient-4)' },
        ];
    }
}
