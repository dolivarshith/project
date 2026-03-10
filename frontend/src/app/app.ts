import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Item, ItemService } from './item.service';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  items: Item[] = [];
  newItem: Item = { name: '', description: '' };
  loading = false;
  error = '';

  constructor(private itemService: ItemService) { }

  ngOnInit(): void {
    this.loadItems();
  }

  loadItems(): void {
    this.loading = true;
    this.itemService.getItems().subscribe({
      next: (data) => {
        this.items = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load items';
        this.loading = false;
      }
    });
  }

  onSubmit(): void {
    if (!this.newItem.name.trim() || !this.newItem.description.trim()) return;

    this.itemService.createItem(this.newItem).subscribe({
      next: (item) => {
        this.items.push(item);
        this.newItem = { name: '', description: '' };
      },
      error: (err) => {
        this.error = 'Failed to create item';
      }
    });
  }
}
