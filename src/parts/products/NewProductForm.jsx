import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addProduct } from "./productsSlice";

export const NewProductForm = () => {
  const dispatch = useDispatch();
  const sellers = useSelector((state) => state.sellers);

  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [price, setPrice] = useState(0);
  const [amount, setAmount] = useState(0);
  const [sellerId, setSellerId] = useState("");
  const [requestStatus, setRequestStatus] = useState("idle");

  const onNameChanged = (e) => setName(e.target.value);
  const onDescChanged = (e) => setDesc(e.target.value);
  const onPriceChanged = (e) => setPrice(e.target.value);
  const onAmountChanged = (e) => setAmount(e.target.value);
  const onSellerChanged = (e) => setSellerId(e.target.value);

  const canBeSaved =
    [name, desc, price, amount, sellerId].every(Boolean) &&
    requestStatus === "idle";

  const onSaveProductClick = async () => {
    if (canBeSaved) {
      try {
        setRequestStatus("in progress");
        await dispatch(
          addProduct({ name, desc, price, amount, seller: sellerId })
        ).unwrap();

        setName("");
        setDesc("");
        setPrice(0);
        setAmount(0);
        setSellerId("");
      } catch (err) {
        console.error("save product error", err);
      } finally {
        setRequestStatus("idle");
      }
    }
  };

  const sellersList = sellers.map((seller) => (
    <option key={seller.id} value={seller.id}>
      {seller.name}
    </option>
  ));

  return (
    <div>
      <h2>Add a New Product</h2>
      <form>
        <p>
          <label htmlFor="productName">Name:</label>
          <input
            id="productName"
            name="productName"
            value={name}
            onChange={onNameChanged}
          />
        </p>

        <p>
          <label htmlFor="prodSeller">Seller:</label>
          <select id="prodSeller" value={sellerId} onChange={onSellerChanged}>
            <option value=""></option>
            {sellersList}
          </select>
        </p>

        <p>
          <label htmlFor="productDesc">Description:</label>
          <textarea
            id="productDesc"
            name="productDesc"
            value={desc}
            onChange={onDescChanged}
          />
        </p>

        <p>
          <label htmlFor="productPrice">Price:</label>
          <input
            id="productPrice"
            name="productPrice"
            type="number"
            value={price}
            onChange={onPriceChanged}
          />
        </p>

        <p>
          <label htmlFor="productAmount">Amount:</label>
          <input
            id="productAmount"
            name="productAmount"
            type="number"
            value={amount}
            onChange={onAmountChanged}
          />
        </p>

        <button type="button" onClick={onSaveProductClick}>
          save
        </button>
      </form>
    </div>
  );
};
