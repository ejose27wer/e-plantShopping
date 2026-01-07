import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "./CartSlice";
import Navbar from "./Navbar";

// Define plant data with 3 categories
const plantCategories = {
  Indoor: [
    { id: 1, name: "Snake Plant", price: 350, image: "https://stacyling.com/wp-content/uploads/2023/01/snake-plants.jpg" },
    { id: 2, name: "Peace Lily", price: 450, image: "https://media.houseandgarden.co.uk/photos/64677e9c55fc4e858e5b4d31/master/w_1600,c_limit/492766473" },
    { id: 3, name: "Monstera", price: 550, image: "https://shopleaf.ph/cdn/shop/files/67A62BCC-761C-4C86-BD83-6ADDC82D98C6_720x.jpg?v=1716856990" },
    { id: 4, name: "Fiddle Leaf Fig", price: 600, image: "https://www.palasa.co.in/cdn/shop/articles/IMG_20220226_173034_1.jpg?v=1694161186&width=1780" },
    { id: 5, name: "Rubber Plant", price: 400, image: "https://www.joyusgarden.com/wp-content/uploads/2018/01/rubber.jpg.webp" },
    { id: 6, name: "ZZ Plant", price: 300, image: "https://glasswingshop.com/cdn/shop/products/8D2A2069.jpg?v=1595400475&width=533" },
  ],
  Outdoor: [
    { id: 7, name: "Bamboo Palm", price: 500, image: "https://hillsidegarden.com.ph/cdn/shop/files/aaa-126.jpg?v=1713952530&width=1080" },
    { id: 8, name: "Bird of Paradise", price: 750, image: "https://worldoffloweringplants.com/wp-content/uploads/2016/04/Bird-of-Paradise-Flower.jpg" },
    { id: 9, name: "Gardenia", price: 650, image: "https://cdn.shopify.com/s/files/1/0062/8532/8445/products/Double_Blooming_Gardenia_6_BB.jpg?v=1630069013" },
    { id: 10, name: "Hibiscus", price: 350, image: "https://images.ctfassets.net/zma7thmmcinb/7LO7owjsHpjZzWCWtaj29z/f54f93f693a66490582b05950ade49a8/Holy-Grail-hardy-hibiscus-lead.jpg" },
    { id: 11, name: "Hydrangea", price: 500, image: "https://cdn.mos.cms.futurecdn.net/ELGoj3MeRV7MiHLRPqdK4E-1280-80.jpg.webp" },
    { id: 12, name: "Lavender", price: 300, image: "https://www.gardenia.net/wp-content/uploads/2023/05/Lavender-Varieties-and-Blooming-Seasons-780x520.webp" },
  ],
  Succulents: [
    { id: 13, name: "Aloe Vera", price: 250, image: "https://www.almanac.com/sites/default/files/styles/or/public/image_nodes/aloe-vera-white-pot_sunwand24-ss_edit_0.jpg?itok=uOJaHAeR" },
    { id: 14, name: "Echeveria", price: 200, image: "https://images.immediate.co.uk/production/volatile/sites/10/2018/02/de6c1191-21f1-4c4c-ba18-069ad48e650b-961e7b9.jpg?quality=90&webp=true&resize=1200,800" },
    { id: 15, name: "Jade Plant", price: 350, image: "https://m.media-amazon.com/images/I/51n0fa4c-iL.jpg" },
    { id: 16, name: "Haworthia", price: 180, image: "https://cdn.shopify.com/s/files/1/0043/3628/7813/files/haworthia-attenuata_480x480.jpg?v=1694750325" },
    { id: 17, name: "Sedum", price: 220, image: "https://www.meadowsfarms.com/wp-content/uploads/2022/08/sedum-info-header.jpg.webp" },
    { id: 18, name: "Kalanchoe", price: 300, image: "https://www.gardenia.net/wp-content/uploads/2017/02/shutterstock_1788357869.jpg" },
  ],
};

const ProductList = ({ onNavigate }) => {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);

  return (
    <div>
      <Navbar onNavigate={onNavigate} />
      <div style={{ padding: "20px" }}>
        {Object.entries(plantCategories).map(([categoryName, plants]) => (
          <div key={categoryName} style={{ marginBottom: "40px" }}>
            <h2>{categoryName} Plants</h2>
            <div style={styles.productGrid}>
              {plants.map((plant) => {
                const isAdded = cart.items[plant.id] !== undefined;

                return (
                  <div key={plant.id} style={styles.productCard}>
                    <img src={plant.image} alt={plant.name} style={styles.image} />
                    <h3>{plant.name}</h3>
                    <p>₱{plant.price}</p>
                    <button
                      onClick={() => dispatch(addItem(plant))}
                      disabled={isAdded}
                    >
                      {isAdded ? "Added" : "Add to Cart"}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  productGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "20px",
  },
  productCard: {
    background: "white",
    borderRadius: "8px",
    textAlign: "center",
    padding: "10px",
  },
  image: {
    width: "100%",
    height: "150px",
    objectFit: "cover",
  },
};

export default ProductList;
