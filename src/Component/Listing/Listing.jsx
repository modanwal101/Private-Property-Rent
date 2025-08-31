import React, { useContext } from "react";
import "./Listing.css";
import { IoMdAddCircleOutline } from "react-icons/io";
import { dataContext } from "../../Context/Usercontext";

function Listing() {
  const {
    title,
    setTitle,
    addListing,
    setaddListing,
    addImage1,
    setaddimage1,
    addImage2,
    setaddimage2,
    addImage3,
    setaddimage3,
    price,
    setprice,
  } = useContext(dataContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Listing added successfully!");
    setaddListing(true);
  };

  return (
    <div id="listing">
      <form onSubmit={handleSubmit}>
        <h2 id="lisingtitle">Add Your Listing</h2>

        <div className="list">
          <label htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            required
            onChange={(e) => setTitle(e.target.value)}
            value={title}
          />
        </div>

        <div className="list">
          <label htmlFor="discription">Description</label>
          <textarea id="dis"></textarea>
        </div>

        <div className="list">
          <label htmlFor="img1">Image1</label>
          <input
            type="file"
            id="img1"
            required
            onChange={(e) => setaddimage1(e.target.files[0])}
          />
        </div>

        <div className="list">
          <label htmlFor="img2">Image2</label>
          <input
            type="file"
            id="img2"
            required
            onChange={(e) => setaddimage2(e.target.files[0])}
          />
        </div>

        <div className="list">
          <label htmlFor="img3">Image3</label>
          <input
            type="file"
            id="img3"
            required
            onChange={(e) => setaddimage3(e.target.files[0])}
          />
        </div>

        <div className="list">
          <label htmlFor="price">Price</label>
          <input
            type="text"
            id="price"
            required
            onChange={(e) => setprice(e.target.value)}
            value={price}
          />
        </div>

        <div className="list">
          <label htmlFor="loc">Location</label>
          <input type="text" id="loc" />
        </div>

        <button id="listingbtn" type="submit">
          Add <IoMdAddCircleOutline />
        </button>
      </form>
    </div>
  );
}

export default Listing;
