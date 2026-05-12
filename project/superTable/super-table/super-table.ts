import {
  Component,
  EventEmitter,
  Input,
  Output,
  ChangeDetectionStrategy
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { TableModule, TableLazyLoadEvent } from 'primeng/table';

import {
  SuperTableConfig,
  SuperTableColumn
} from './super-table.types';

@Component({
  selector: 'superTable',
  standalone: true,
  imports: [CommonModule, TableModule],
  templateUrl: './super-table.html',
  styleUrls: ['./super-table.scss'],
})
export class SuperTableComponent {

  @Input({ required: true })
  config!: SuperTableConfig;

  @Input()
  data: unknown[] = [];

  @Input() first = 0;

  @Output()
  lazyLoad = new EventEmitter<TableLazyLoadEvent>();

  trackByField(index: number, col: SuperTableColumn): string {
    return col.field;
  }

  onLazyLoad(event: TableLazyLoadEvent): void {
    this.lazyLoad.emit(event);
  }
}