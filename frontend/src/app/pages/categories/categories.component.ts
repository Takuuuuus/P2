import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CategoryService } from '../../services/category.service';
import { Category } from '../../models/models';

@Component({
    selector: 'app-categories',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
    <div class="page-container">
      <div class="page-header">
        <h1>Categories</h1>
        <button class="btn btn-primary" (click)="openModal()">
          <span>+</span> New Category
        </button>
      </div>

      <div class="card-grid">
        <div class="glass-card" *ngFor="let category of categories" style="padding: 24px;">
          <div class="flex-between mb-4">
            <h3 style="font-size: 18px; font-weight: 600; color: var(--text-primary); margin:0;">{{ category.name }}</h3>
            <div class="flex gap-2">
              <button class="btn-icon" style="width: 28px; height: 28px; font-size: 12px;" (click)="editCategory(category)" title="Edit">✎</button>
              <button class="btn-icon" style="width: 28px; height: 28px; font-size: 12px; color: var(--accent-red); border-color: rgba(239, 68, 68, 0.2);" (click)="deleteCategory(category.id!)" title="Delete">🗑</button>
            </div>
          </div>
          
          <p style="color: var(--text-secondary); font-size: 14px; margin-bottom: 20px; line-height: 1.5; min-height: 42px;">
            {{ category.description || 'No description provided.' }}
          </p>
          
          <div style="display: flex; align-items: center; gap: 8px;">
            <span style="font-size: 18px;">📦</span>
            <span style="font-size: 14px; font-weight: 600; color: var(--accent-cyan);">{{ category.productCount || 0 }} Products</span>
          </div>
        </div>
        
        <div *ngIf="categories.length === 0" style="grid-column: 1 / -1; text-align: center; padding: 60px; color: var(--text-muted);">
          No categories found. Create your first category to get started.
        </div>
      </div>

      <!-- Modal -->
      <div class="modal-overlay" *ngIf="isModalOpen">
        <div class="modal-content">
          <div class="modal-header">
            <h2>{{ isEditing ? 'Edit Category' : 'New Category' }}</h2>
            <button class="modal-close" (click)="closeModal()">×</button>
          </div>
          
          <div class="form-group">
            <label>Category Name</label>
            <input type="text" class="form-control" [(ngModel)]="currentCategory.name" placeholder="e.g. Electronics, Clothing...">
          </div>
          
          <div class="form-group">
            <label>Description</label>
            <textarea class="form-control" [(ngModel)]="currentCategory.description"></textarea>
          </div>
          
          <div class="modal-footer">
            <button class="btn btn-secondary" (click)="closeModal()">Cancel</button>
            <button class="btn btn-primary" (click)="saveCategory()">Save Category</button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class CategoriesComponent implements OnInit {
    categories: Category[] = [];

    isModalOpen = false;
    isEditing = false;

    currentCategory: Category = {
        name: '',
        description: ''
    };

    constructor(private categoryService: CategoryService) { }

    ngOnInit() {
        this.loadCategories();
    }

    loadCategories() {
        this.categoryService.getAll().subscribe(data => this.categories = data);
    }

    openModal() {
        this.isEditing = false;
        this.currentCategory = { name: '', description: '' };
        this.isModalOpen = true;
    }

    editCategory(category: Category) {
        this.isEditing = true;
        this.currentCategory = { ...category };
        this.isModalOpen = true;
    }

    closeModal() {
        this.isModalOpen = false;
    }

    saveCategory() {
        if (this.isEditing && this.currentCategory.id) {
            this.categoryService.update(this.currentCategory.id, this.currentCategory).subscribe(() => {
                this.loadCategories();
                this.closeModal();
            });
        } else {
            this.categoryService.create(this.currentCategory).subscribe(() => {
                this.loadCategories();
                this.closeModal();
            });
        }
    }

    deleteCategory(id: number) {
        if (confirm('Are you sure you want to delete this category? This might fail if products are still attached to it.')) {
            this.categoryService.delete(id).subscribe(() => {
                this.loadCategories();
            });
        }
    }
}
