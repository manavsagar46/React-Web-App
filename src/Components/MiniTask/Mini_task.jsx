import "./Mini_task.css";
import NavBar from "../NavBar/NavBar";
import axios from "axios";
import { useState, useEffect, useRef } from "react";
import { GiHamburgerMenu } from "react-icons/gi";

const Mini_task = () => {
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [priceFilter, setPriceFilter] = useState(100);
  const [clicked, setClicked] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const categories = ["men's clothing", "women's clothing", "jewelery", "electronics"];
  const rangeRef = useRef();

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products/")
      .then((response) => {
        setProducts(response.data);
        console.log(response.data);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  }, []);


  const data = products
    .filter((product) =>
      product.title.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .filter((product) => product.price <= priceFilter)
    .filter((product) =>
      selectedCategories.length > 0
        ? selectedCategories.includes(product.category)
        : true
    );

  return (
    <div>
      <NavBar onSearch={setSearchQuery} />
      <h1 style={{ textAlign: "center",  textDecoration: "underline"}}>Fake Store Products</h1>

      {/* ----- Products Container ----- */}
      <div className="mainContainer">
        {data.map((product) => (
          <div key={product.id} className="product">
            <div className="image">
              <img src={product.image} alt={product.title} />
            </div>
            <div className="title">
              <p>{product.title.substr(0,36) + "..."}</p>
            </div>
            <div className="desc">
              <span>
                <b>Price: ${product.price}</b>
              </span>
              <span>
                <b>Rating: {product.rating.rate}⭐</b>
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* ----- side bar ----- */}
      <GiHamburgerMenu className="sideBarIcon" onClick={() => setClicked((prev) => !prev)}/>
      <div className={`sideBar ${clicked ? "open" : ""}`}>
        <h3>Filter Products </h3>
        <div><br />
          {/* Filtering using range */}
          <label htmlFor="price"><b>Price Range</b> : ${priceFilter}</label>
          <br />
          <input
            type="range"
            min={0}
            max={100}
            name="price"
            ref={rangeRef}
            step={10}
            value={priceFilter}
            onChange={(e) => setPriceFilter(Number(e.target.value))}
          />
        </div>

        {/* filtering using category */}
        <div>
          <h4>Category</h4>
          {categories.map((cat) => (
            <div key={cat}>
              <input
                type="checkbox"
                value={cat}
                checked={selectedCategories.includes(cat)}
                onChange={(e) => {
                  if (e.target.checked) {
                    setSelectedCategories([...selectedCategories, cat]);
                  } else {
                    setSelectedCategories(
                      selectedCategories.filter((c) => c !== cat)
                    );
                  }
                }}
              />
              <label>{cat}</label>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Mini_task;
