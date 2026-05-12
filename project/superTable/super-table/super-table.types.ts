export interface SuperTableColumn {
  field: string;
  header: string;
  sortable?: boolean;
  filter?: boolean;
  style?: Record<string, string>;
  type?: 'text' | 'number' | 'currency';
}

export interface SuperTableConfig {
  columns: SuperTableColumn[];
  paginator?: boolean;
  rows?: number;
  totalRecords?: number;
  lazy?: boolean;
  sortMode?: 'single' | 'multiple';
  scrollable?: boolean;
  scrollHeight?: string;
  stripedRows?: boolean;
  showGridlines?: boolean;
}