import React from 'react';

function InvoiceItem({ item }) {
  const { name, quantity, price } = item;
  const subtotal = quantity * price;

  return (
    <tr>
      <td>{name}</td>
      <td>{quantity}</td>
      <td>${price.toFixed(2)}</td>
      <td>${subtotal.toFixed(2)}</td>
    </tr>
  );
}

export default InvoiceItem;
