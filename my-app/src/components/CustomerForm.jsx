import React from 'react';

function CustomerForm({ customerInfo, setCustomerInfo }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setCustomerInfo({ ...customerInfo, [name]: value });
  };

  return (
    <div className="card p-3 mb-4">
      <h5>Customer Information</h5>
      {['name', 'address', 'email', 'phone'].map((field) => (
        <input
          key={field}
          type="text"
          name={field}
          placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
          className="form-control my-2"
          value={customerInfo[field]}
          onChange={handleChange}
        />
      ))}
    </div>
  );
}

export default CustomerForm;
