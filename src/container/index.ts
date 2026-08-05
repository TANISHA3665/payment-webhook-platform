import { InMemoryOrderRepository } from "../repositories/InMemoryOrderRepository";
import { OrderService } from "../services/order.service";
import { CreateOrderHandler } from "../handlers/createOrder";

const orderRepository = new InMemoryOrderRepository();
const orderService = new OrderService(orderRepository);

export const createOrderHandler = new CreateOrderHandler(orderService);
