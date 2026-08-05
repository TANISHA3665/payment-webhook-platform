export interface Order {
  id: string;
  amount: number;
  currency: string;
  status: string;
  createdAt: Date;
}

export interface IOrderRepository {
  save(order: Order): Promise<Order>;

  findById(id: string): Promise<Order | undefined>;

  getAll(): Promise<Order[]>;
}