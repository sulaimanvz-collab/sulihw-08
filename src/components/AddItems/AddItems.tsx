type Props = {
  items: any[];
  onAdd: (item: any) => void;
};

const AddItems = ({ items, onAdd }: Props) => {
  return (
    <div>
      <h2>Add Items</h2>

      {items.map((item) => (
        <div key={item.id} onClick={() => onAdd(item)}>
          <img src={item.image} width="80" />
          <p>{item.name}</p>
          <p>{item.price} KGS</p>
        </div>
      ))}
    </div>
  );
};

export default AddItems;
