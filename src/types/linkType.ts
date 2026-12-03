export interface Link {
  id: string;
  title: string;
  url: string;
  countClicks: number;
  active: boolean;
  order: number;
  inRotationPool: boolean;
  categoryId?: string;
}
