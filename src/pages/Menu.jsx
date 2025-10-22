import { supabase } from "../lib/supabaseClient";
import { useEffect, useState } from "react";

export default function Menu() {
  const [menu, setMenu] = useState([]);
  useEffect(() => {
    async function fetchMenu() {
      const { data, error } = await supabase.from("menu_items").select("*");
      if (error) console.error("Error fetching menu:", error);
      else setMenu(data);
    }
    fetchMenu();
  }, []);

  // Example static menu if backend isn't connected yet
  useEffect(() => {
    setMenu([
      {
        id: 1,
        name: "Caramel Latte",
        description: "Rich espresso with caramel syrup and steamed milk.",
        price: "₱160",
        image: "/images/caramel-latte.jpg",
      },
      {
        id: 2,
        name: "Cappuccino",
        description: "Perfectly frothed milk over a shot of espresso.",
        price: "₱150",
        image: "/images/cappuccino.jpg",
      },
      {
        id: 3,
        name: "Mocha",
        description: "A chocolate-infused espresso blend with creamy milk.",
        price: "₱170",
        image: "/images/mocha.jpg",
      },
      {
        id: 4,
        name: "Cold Brew",
        description: "Smooth and refreshing, steeped for 18 hours.",
        price: "₱140",
        image: "/images/coldbrew.jpg",
      },
    ]);
  }, []);

  return (
    <section className="menu-section">
      <h2>Our Coffee Menu</h2>
      <p className="menu-desc">Crafted with care, brewed with love.</p>

      <div className="menu-grid">
        {menu.map((item) => (
          <div className="menu-card" key={item.id}>
            <div className="menu-img">
              <img src={item.image} alt={item.name} />
            </div>
            <div className="menu-info">
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <span className="price">{item.price}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
