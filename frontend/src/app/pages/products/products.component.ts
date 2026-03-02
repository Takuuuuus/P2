import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { CategoryService } from '../../services/category.service';
import { Product, Category } from '../../models/models';

@Component({
    selector: 'app-products',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
    <div class="page-container">
      <div class="page-header">
        <h1>Products Manager</h1>
        <button class="btn btn-primary" (click)="openModal()">
          <span>+</span> New Product
        </button>
      </div>

      <div class="toolbar mb-4">
        <div class="search-bar" style="flex: 1; max-width: 300px;">
          <input type="text" class="form-control" placeholder="Search products..." [(ngModel)]="searchQuery" (input)="onSearch()">
        </div>
        <select class="form-control" style="width: 200px;" [(ngModel)]="selectedCategoryId" (change)="onFilterChange()">
          <option [ngValue]="null">All Categories</option>
          <option *ngFor="let cat of categories" [ngValue]="cat.id">{{ cat.name }}</option>
        </select>
      </div>

      <div class="glass-card" style="padding: 0; overflow-x: auto;">
        <table class="data-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let product of products">
              <td>
                <div style="width: 40px; height: 40px; border-radius: 8px; background: rgba(255,255,255,0.05); display: flex; align-items: center; justify-content: center; overflow: hidden;">
                  <img *ngIf="product.imageUrl" [src]="product.imageUrl" style="width: 100%; height: 100%; object-fit: cover;">
                  <span *ngIf="!product.imageUrl" style="font-size: 20px; color: var(--text-muted);">📦</span>
                </div>
              </td>
              <td>
                <div style="font-weight: 500; color: var(--text-primary)">{{ product.name }}</div>
                <div style="font-size: 12px; color: var(--text-muted); max-width: 200px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">{{ product.description }}</div>
              </td>
              <td>{{ product.categoryName || 'Uncategorized' }}</td>
              <td style="font-weight: 600;">\${{ product.price | number:'1.2-2' }}</td>
              <td>
                <span [ngStyle]="{'color': product.stock < 10 ? 'var(--accent-red)' : 'var(--text-secondary)'}">
                  {{ product.stock }}
                </span>
                <span *ngIf="product.stock < 10" class="badge badge-low-stock ml-2" style="font-size: 10px; margin-left: 8px;">Low</span>
              </td>
              <td>
                <span class="badge" [ngClass]="product.status === 'ACTIVE' ? 'badge-active' : 'badge-cancelled'">
                  {{ product.status }}
                </span>
              </td>
              <td>
                <div class="flex gap-2">
                  <button class="btn-icon" (click)="editProduct(product)" title="Edit">✎</button>
                  <button class="btn-icon" style="color: var(--accent-red); border-color: rgba(239, 68, 68, 0.2);" (click)="deleteProduct(product.id!)" title="Delete">🗑</button>
                </div>
              </td>
            </tr>
            <tr *ngIf="products.length === 0">
              <td colspan="7" class="text-center" style="padding: 40px;">No products found</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Modal -->
      <div class="modal-overlay" *ngIf="isModalOpen">
        <div class="modal-content">
          <div class="modal-header">
            <h2>{{ isEditing ? 'Edit Product' : 'New Product' }}</h2>
            <button class="modal-close" (click)="closeModal()">×</button>
          </div>
          
          <div class="form-group">
            <label>Name</label>
            <input type="text" class="form-control" [(ngModel)]="currentProduct.name">
          </div>
          
          <div class="flex gap-3">
            <div class="form-group" style="flex: 1;">
              <label>Price ($)</label>
              <input type="number" class="form-control" [(ngModel)]="currentProduct.price">
            </div>
            <div class="form-group" style="flex: 1;">
              <label>Stock</label>
              <input type="number" class="form-control" [(ngModel)]="currentProduct.stock">
            </div>
          </div>
          
          <div class="flex gap-3">
            <div class="form-group" style="flex: 1;">
              <label>Category</label>
              <select class="form-control" [(ngModel)]="currentProduct.categoryId">
                <option [ngValue]="null">Select Category</option>
                <option *ngFor="let cat of categories" [ngValue]="cat.id">{{ cat.name }}</option>
              </select>
            </div>
            <div class="form-group" style="flex: 1;">
              <label>Status</label>
              <select class="form-control" [(ngModel)]="currentProduct.status">
                <option value="ACTIVE">Active</option>
                <option value="INACTIVE">Inactive</option>
              </select>
            </div>
          </div>
          
          <div class="form-group">
            <label>Image URL</label>
            <input type="text" class="form-control" [(ngModel)]="currentProduct.imageUrl" placeholder="https://...">
          </div>
          
          <div class="form-group">
            <label>Description</label>
            <textarea class="form-control" [(ngModel)]="currentProduct.description"></textarea>
          </div>
          
          <div class="modal-footer">
            <button class="btn btn-secondary" (click)="closeModal()">Cancel</button>
            <button class="btn btn-primary" (click)="saveProduct()">Save Product</button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ProductsComponent implements OnInit {
    products: Product[] = [];
    categories: Category[] = [];

    searchQuery = '';
    selectedCategoryId: number | null = null;
    searchTimeout: any;

    isModalOpen = false;
    isEditing = false;

    currentProduct: Product = {
        name: '',
        description: '',
        price: 0,
        stock: 0,
        imageUrl: '',
        status: 'ACTIVE'
    };

    constructor(
        private productService: ProductService,
        private categoryService: CategoryService
    ) { }

    ngOnInit() {
        this.loadCategories();
        this.loadProducts();
    }

    loadCategories() {
        this.categoryService.getAll().subscribe(data => this.categories = data);
    }

    loadProducts() {
        if (this.selectedCategoryId) {
            this.productService.getByCategory(this.selectedCategoryId).subscribe(data => this.products = data);
        } else {
            this.productService.getAll().subscribe(data => this.products = data);
        }
    }

    onSearch() {
        clearTimeout(this.searchTimeout);
        this.searchTimeout = setTimeout(() => {
            if (this.searchQuery.trim()) {
                this.productService.search(this.searchQuery).subscribe(data => this.products = data);
            } else {
                this.loadProducts();
            }
        }, 400);
    }

    onFilterChange() {
        this.searchQuery = '';
        this.loadProducts();
    }

    openModal() {
        this.isEditing = false;
        this.currentProduct = { name: '', description: '', price: 0, stock: 0, imageUrl: '', status: 'ACTIVE', categoryId: null as any };
        this.isModalOpen = true;
    }

    editProduct(product: Product) {
        this.isEditing = true;
        this.currentProduct = { ...product };
        this.isModalOpen = true;
    }

    closeModal() {
        this.isModalOpen = false;
    }

    saveProduct() {
        if (this.isEditing && this.currentProduct.id) {
            this.productService.update(this.currentProduct.id, this.currentProduct).subscribe(() => {
                this.loadProducts();
                this.closeModal();
            });
        } else {
            this.productService.create(this.currentProduct).subscribe(() => {
                this.loadProducts();
                this.closeModal();
            });
        }
    }

    deleteProduct(id: number) {
        if (confirm('Are you sure you want to delete this product?')) {
            this.productService.delete(id).subscribe(() => {
                this.loadProducts();
            });
        }
    }
}
