import "../NavBar/navbar.css";

const NavBar = ({onSearch}) => {
  return (
    <div className="NavBar">
      <div>
        <img src="e_img_2.jpg" alt="" width="100px" />
      </div>
      <div className="input">
        <input
          type="text"
          placeholder="Search products..."
          onChange={(e) => onSearch(e.target.value)}
        />
        <span>🔍</span>
      </div>
      <div className="btn">
        <button className="btns">Login</button>
        <button className="btns">SignUp</button>
      </div>
    </div>
  );
};

export default NavBar;
