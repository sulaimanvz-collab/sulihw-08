import { useState } from "react";

import AddItems from "./components/AddItems/AddItems";
import OrderDetails from "./components/OrderDetails/OrderDetails";
import "./App.css";

import burgerImg from "./assets/burger.png";
import colaImg from "./assets/cola.png";
import sprite from "./assets/sprite.png";
import fantaImg from "./assets/fanta.png";
import friesImg from "./assets/fries.png";
import pizzaImg from "./assets/pizza.png";
import hotdogImg from "./assets/hot-dog.png";
import blackteaImg from "./assets/black-tea.png";
import donerImg from "./assets/doner.png";
import bigdonerImg from "./assets/big-doner.png";
import liptongreenImg from "./assets/lipton-green.png";
import liptonraspberryImg from "./assets/lipton-raspberry.png";
import liptonpeachImg from "./assets/lipton-peach.png";

import type { MenuItem, OrderItem } from "./types";

const App = () => {
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);

  const menuItems: MenuItem[] = [
    {
      id: 1,
      name: "Burger",
      price: 200,
      image: burgerImg,
    },
    {
      id: 2,
      name: "Doner",
      price: 200,
      image: donerImg,
    },
    {
      id: 3,
      name: "Big Doner",
      price: 250,
      image: bigdonerImg,
    },
    {
      id: 4,
      name: "Pizza",
      price: 300,
      image: pizzaImg,
    },
    {
      id: 5,
      name: "Fries",
      price: 80,
      image: friesImg,
    },
    {
      id: 6,
      name: "Hot Dog",
      price: 150,
      image: hotdogImg,
    },
    {
      id: 7,
      name: "Cola",
      price: 60,
      image: colaImg,
    },
    {
      id: 8,
      name: "Sprite",
      price: 60,
      image: sprite,
    },
    {
      id: 9,
      name: "Fanta",
      price: 60,
      image: fantaImg,
    },
    {
      id: 10,
      name: "Black Tea",
      price: 30,
      image: blackteaImg,
    },
    {
      id: 11,
      name: "Lipton Green",
      price: 60,
      image: liptongreenImg,
    },
    {
      id: 12,
      name: "Lipton Raspberry",
      price: 60,
      image: liptonraspberryImg,
    },
    {
      id: 13,
      name: "Lipton Peach",
      price: 60,
      image: liptonpeachImg,
    },
  ];

  const addItem = (item: MenuItem) => {
    setOrderItems((prev) => {
      const existingItem = prev.find((i) => i.id === item.id);

      if (existingItem) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, amount: i.amount + 1 } : i,
        );
      }

      return [...prev, { ...item, amount: 1 }];
    });
  };

  const deleteItem = (id: number) => {
    setOrderItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="app">
      <h1>Fast Food Kiosk</h1>

      <div className="container">
        <AddItems items={menuItems} onAdd={addItem} />

        <OrderDetails items={orderItems} onDelete={deleteItem} />
      </div>
    </div>
  );
};

export default App;
