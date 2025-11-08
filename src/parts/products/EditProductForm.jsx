import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { productUpdated } from "./productsSlice";
import { useNavigate, useParams } from "react-router-dom";
import { selectAllProducts } from "./productsSlice";

export const EditProductForm = () => {
  let params = useParams();
  const { productId } = params;
  const product = useSelector((state) => selectAllProducts(state, productId));

  const [name, setName] = useState(product.name);
  const [desc, setDesc] = useState(product.desc);
  const [price, setPrice] = useState(product.price);
  const [amount, setAmount] = useState(product.amount);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onNameChanged = (e) => setName(e.target.value);
  const onDescChanged = (e) => setDesc(e.target.value);
  const onPriceChanged = (e) => setPrice(e.target.value);
  const onAmountChanged = (e) => setAmount(e.target.value);

  const onSaveProductClick = () => {
    if (name && desc && price && amount) {
      dispatch(
        productUpdated({
          id: productId,
          name,
          desc,
          price,
          amount,
        })
      );

      navigate(`/products/${productId}`);
    }
  };

  return (
    <div>
      <h2>Edit Product</h2>
      <form>
        <p>
          <label htmlFor="productName">Name:</label>
          <input
            id="productName"
            name="productName"
            value={name}
            onChange={onNameChanged}
          />

          <label htmlFor="productDesc">Description:</label>
          <textarea
            id="productDesc"
            name="productDesc"
            value={desc}
            onChange={onDescChanged}
          />

          <label htmlFor="productPrice">Price:</label>
          <input
            id="productPrice"
            name="productPrice"
            type="number"
            value={price}
            onChange={onPriceChanged}
          />

          <label htmlFor="productAmount">Amount:</label>
          <input
            id="productAmount"
            name="productAmount"
            type="number"
            value={amount}
            onChange={onAmountChanged}
          />

          <button type="button" onClick={onSaveProductClick}>
            save
          </button>
        </p>
      </form>
    </div>
  );
};
