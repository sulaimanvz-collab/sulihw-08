import type { OrderItem } from "../../types";

type Props = {
  items: OrderItem[];
  onDelete: (id: number) => void;
};

const OrderDetails = ({ items, onDelete }: Props) => {
  const total = items.reduce((sum, item) => sum + item.price * item.amount, 0);

  return (
    <div>
      <h2>Order Details</h2>

      {items.length === 0 ? (
        <p>Order is empty</p>
      ) : (
        <>
          {items.map((item) => (
            <div key={item.id}>
              <p>
                {item.name} x{item.amount}
              </p>

              <p>{item.price * item.amount} KGS</p>

              <button onClick={() => onDelete(item.id)}>Delete</button>
            </div>
          ))}

          <hr />

          <h3>Total: {total} KGS</h3>
        </>
      )}
    </div>
  );
};

export default OrderDetails;
