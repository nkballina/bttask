export interface ModeConfig {
  columns: { field: string; header: string }[];
  paginator: boolean;
  rows: number;
  totalRecords: number;
 lazy?: boolean;
}

export interface Mode {
  id: string;
  label: string;
  config: ModeConfig;
}

export const modes: Mode[] = [
  {
    id: 'basic',
    label: 'Basic Table',
    config: {
      columns: [
        { field: 'id', header: 'ID' },
        { field: 'title', header: 'Title' },
        { field: 'price', header: 'Price' }
      ],
      paginator: true,
      rows: 10,
      totalRecords: 0
    }
  },
  {
    id: 'full',
    label: 'Full Dataset',
    config: {
      columns: [
        { field: 'id', header: 'ID' },
        { field: 'title', header: 'Title' },
        { field: 'description', header: 'Description' },
        { field: 'category', header: 'Category' },
        { field: 'price', header: 'Price' },
        { field: 'rating', header: 'Rating' },
        { field: 'stock', header: 'Stock' }
      ],
      paginator: true,
      rows: 10,
      totalRecords: 0
    }
  },
  {
    id: 'compact',
    label: 'Compact Mode',
    config: {
      columns: [
        { field: 'title', header: 'Product' },
        { field: 'price', header: 'Price' }
      ],
      paginator: true,
      rows: 5,
      totalRecords: 0
    }
  }
];