import { Schema, model, Types } from "mongoose"

interface IOrderItem {
    product: Types.ObjectId;
    quantity: number;
}

interface IOrder {
    user: Types.ObjectId;
    items: IOrderItem[];
    totalPrice: number;
}

const orderSchema = new Schema<IOrder>({
    user: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    items: [{
        product: {
            type: Schema.Types.ObjectId,
            ref: "Product",
            required: true,
        },
        quantity: {
            type: Number,
            required: true
        }
    }],
    totalPrice: {
        type: Number,
        required: true,
    }
})

export const Order = model<IOrder>("Order", orderSchema);