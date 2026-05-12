import {
  Component,
  ChangeDetectionStrategy,
  inject
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  TableLazyLoadEvent
} from 'primeng/table';

import {
  Product,
  ProductsResponse
} from './products';

import { modes, Mode } from './modes';

import { SuperTableComponent } from '../../project/superTable/super-table/super-table';
import { DatabaseService } from './database';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    SuperTableComponent
  ],
  templateUrl: './app.html',
  // changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent {

  private readonly database = inject(DatabaseService);

  products: Product[] = [];

  modes = modes;
  first = 0;
  rows = 10;

  activeMode!: Mode;

  ngOnInit(): void {
     this.setMode(this.modes[0]);

  this.loadProducts({
    first: 0,
    rows: 10
  });
  }

  setMode(mode: Mode): void {

    this.first = 0;

  this.activeMode = {
    ...mode,
    config: {
      ...mode.config
    }
  };

  this.loadProducts({
    first: 0,
    rows: mode.config.rows
  });
  }

loadProducts(event: TableLazyLoadEvent): void {

  this.first = event.first ?? 0;
  this.rows = event.rows ?? 10;

  this.database
    .getProducts(this.first, this.rows)
    .subscribe((response: ProductsResponse) => {
      this.products = [...response.products];
      this.activeMode = {
        ...this.activeMode,
        config: {
          ...this.activeMode.config,
          totalRecords: response.total
        }
      };
    });
}
}