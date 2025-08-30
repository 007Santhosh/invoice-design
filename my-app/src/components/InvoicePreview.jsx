import React from 'react';
import InvoiceItem from './InvoiceItem';

//import './InvoicePreview.css'; // Optional styling

function InvoicePreview({ customerInfo, products }) {
  const total = products.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="invoice-preview p-3 border rounded bg-light">
      <h5>Invoice</h5>
      <hr />
      <div>
        <strong>{customerInfo.name}</strong><br />
        {customerInfo.address}<br />
        {customerInfo.email}<br />
        {customerInfo.phone}
      </div>

      <table className="table table-bordered mt-3">
        <thead className="table-secondary">
          <tr>
            <th>Product</th><th>Qty</th><th>Price</th><th>Subtotal</th>
          </tr>
        </thead>
        <tbody>
          {products.map((item, idx) => (
            <tr key={idx}>
              <td>{item.name}</td>
              <td>{item.quantity}</td>
              <td>${item.price.toFixed(2)}</td>
              <td>${(item.price * item.quantity).toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan="3" className="text-end"><strong>Total:</strong></td>
            <td><strong>${total.toFixed(2)}</strong></td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

export default InvoicePreview;
