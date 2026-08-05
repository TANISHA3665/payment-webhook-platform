import {
  APIGatewayProxyEvent,
  APIGatewayProxyResult,
} from "aws-lambda";

import { createOrderSchema } from "../validators/order.validator";
import { OrderService } from "../services/order.service";

export class CreateOrderHandler {
    constructor(
        private orderService: OrderService
    ) {}

    async handle(event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> {
        const body = JSON.parse(event.body ?? "{}");

        const data = createOrderSchema.parse(body);

        const order = await this.orderService.createOrder(
            data.amount,
            data.currency
        );
    
        return {
            statusCode: 201,
            body: JSON.stringify(order),
        };
    }
} 