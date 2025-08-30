import React from 'react';

function ProductList({ products, setProducts }) {
  const handleChange = (index, e) => {
    const updated = [...products];
    updated[index][e.target.name] = e.target.name === 'quantity' || e.target.name === 'price'
      ? parseFloat(e.target.value)
      : e.target.value;
    setProducts(updated);
  };

  const addProduct = () => setProducts([...products, { name: '', quantity: 1, price: 0 }]);
  const removeProduct = (index) => setProducts(products.filter((_, i) => i !== index));

  return (
    <div className="card p-3 mb-4">
      <h5>Products</h5>
      {products.map((product, idx) => (
        <div key={idx} className="row align-items-center mb-2">
          <div className="col-5">
            <input name="name" className="form-control" placeholder="Product" value={product.name} onChange={(e) => handleChange(idx, e)} />
          </div>
          <div className="col-2">
            <input name="quantity" type="number" className="form-control" value={product.quantity} onChange={(e) => handleChange(idx, e)} />
          </div>
          <div className="col-3">
            <input name="price" type="number" className="form-control" value={product.price} onChange={(e) => handleChange(idx, e)} />
          </div>
          <div className="col-2">
            <button onClick={() => removeProduct(idx)} className="btn btn-danger btn-sm">X</button>
          </div>
        </div>
      ))}
      <button className="btn btn-primary mt-2" onClick={addProduct}>+ Add Product</button>
    </div>
  );
}

export default ProductList;
