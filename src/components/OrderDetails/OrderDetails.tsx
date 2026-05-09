type Props = {
  items: any[];
  onDelete: (id: number) => void;
};

const OrderDetails = ({ items, onDelete }: Props) => {
  return (
    <div>
      <h2>Order</h2>

      {items.length === 0 ? (
        <p>Order is empty</p>
      ) : (
        items.map((item) => (
          <div key={item.id}>
            <p>
              {item.name} x{item.amount}
            </p>
            <p>{item.price * item.amount} KGS</p>

            <button onClick={() => onDelete(item.id)}>Delete</button>
          </div>
        ))
      )}
    </div>
  );
};

export default OrderDetails;
