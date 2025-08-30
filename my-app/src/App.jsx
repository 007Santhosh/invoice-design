import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/invoice.css';
import CustomerForm from './components/CustomerForm';
import ProductList from './components/ProductList';
import InvoicePreview from './components/InvoicePreview';

function App() {
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    address: '',
    email: '',
    phone: ''
  });

  const [products, setProducts] = useState([
    { name: '', quantity: 1, price: 0 }
  ]);

  return (
    <div className="container py-4">
      <h2 className="mb-4 text-center">Invoice Designer</h2>
      <div className="row">
        <div className="col-md-6">
          <CustomerForm customerInfo={customerInfo} setCustomerInfo={setCustomerInfo} />
          <ProductList products={products} setProducts={setProducts} />
        </div>
        <div className="col-md-6">
          <InvoicePreview customerInfo={customerInfo} products={products} />
        </div>
      </div>
    </div>
  );
}

export default App;
