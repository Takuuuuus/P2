import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
    selector: 'app-sidebar',
    standalone: true,
    imports: [RouterLink, RouterLinkActive],
    template: `
    <aside class="sidebar">
      <div class="sidebar-header">
        <div class="logo">
          <span class="logo-icon">◆</span>
          <span class="logo-text">E-Commerce</span>
        </div>
        <span class="logo-sub">Management</span>
      </div>

      <nav class="nav-menu">
        <a routerLink="/dashboard" routerLinkActive="active" class="nav-item">
          <span class="nav-icon">📊</span>
          <span class="nav-label">Dashboard</span>
        </a>
        <a routerLink="/products" routerLinkActive="active" class="nav-item">
          <span class="nav-icon">📦</span>
          <span class="nav-label">Products</span>
        </a>
        <a routerLink="/categories" routerLinkActive="active" class="nav-item">
          <span class="nav-icon">🏷️</span>
          <span class="nav-label">Categories</span>
        </a>
        <a routerLink="/orders" routerLinkActive="active" class="nav-item">
          <span class="nav-icon">🛒</span>
          <span class="nav-label">Orders</span>
        </a>
        <a routerLink="/customers" routerLinkActive="active" class="nav-item">
          <span class="nav-icon">👥</span>
          <span class="nav-label">Customers</span>
        </a>
      </nav>

      <div class="sidebar-footer">
        <div class="footer-card">
          <span class="footer-icon">⚡</span>
          <div>
            <div class="footer-title">Pro Version</div>
            <div class="footer-sub">Advanced analytics</div>
          </div>
        </div>
      </div>
    </aside>
  `,
    styles: [`
    .sidebar {
      width: var(--sidebar-width);
      height: 100vh;
      position: fixed;
      left: 0;
      top: 0;
      background: rgba(10, 10, 30, 0.95);
      backdrop-filter: blur(20px);
      border-right: 1px solid var(--border-glass);
      display: flex;
      flex-direction: column;
      z-index: 100;
      padding: 0;
    }

    .sidebar-header {
      padding: 28px 24px 20px;
      border-bottom: 1px solid var(--border-glass);
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .logo-icon {
      font-size: 24px;
      background: var(--gradient-1);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .logo-text {
      font-size: 20px;
      font-weight: 700;
      background: var(--gradient-1);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .logo-sub {
      font-size: 12px;
      color: var(--text-muted);
      margin-top: 2px;
      padding-left: 34px;
    }

    .nav-menu {
      flex: 1;
      padding: 16px 12px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .nav-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 16px;
      border-radius: 12px;
      color: var(--text-secondary);
      text-decoration: none;
      font-size: 14px;
      font-weight: 500;
      transition: var(--transition);
      position: relative;
      overflow: hidden;
    }

    .nav-item:hover {
      background: rgba(255, 255, 255, 0.05);
      color: var(--text-primary);
    }

    .nav-item.active {
      background: linear-gradient(135deg, rgba(0, 212, 255, 0.1), rgba(124, 58, 237, 0.1));
      color: var(--accent-cyan);
      border: 1px solid rgba(0, 212, 255, 0.15);
    }

    .nav-item.active::before {
      content: '';
      position: absolute;
      left: 0;
      top: 20%;
      height: 60%;
      width: 3px;
      background: var(--gradient-1);
      border-radius: 0 3px 3px 0;
    }

    .nav-icon {
      font-size: 18px;
      width: 24px;
      text-align: center;
    }

    .nav-label {
      flex: 1;
    }

    .sidebar-footer {
      padding: 16px 12px;
      border-top: 1px solid var(--border-glass);
    }

    .footer-card {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 14px 16px;
      background: linear-gradient(135deg, rgba(124, 58, 237, 0.1), rgba(236, 72, 153, 0.1));
      border: 1px solid rgba(124, 58, 237, 0.15);
      border-radius: 12px;
    }

    .footer-icon {
      font-size: 20px;
    }

    .footer-title {
      font-size: 13px;
      font-weight: 600;
      color: var(--text-primary);
    }

    .footer-sub {
      font-size: 11px;
      color: var(--text-muted);
    }
  `]
})
export class SidebarComponent { }
