import type { MenuItem } from "../../types";

type Props = {
  items: MenuItem[];
  onAdd: (item: MenuItem) => void;
};

const AddItems = ({ items, onAdd }: Props) => {
  return (
    <div>
      <h2>Menu</h2>

      {items.map((item) => (
        <div key={item.id} onClick={() => onAdd(item)}>
          <img src={item.image} alt={item.name} width="80" />
          <h3>{item.name}</h3>
          <p>{item.price} KGS</p>
        </div>
      ))}
    </div>
  );
};

export default AddItems;
