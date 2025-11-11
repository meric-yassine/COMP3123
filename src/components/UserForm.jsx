import React from "react";

export default function UserForm({ formData, onChange, onSubmit, onReset }) {
  return (
    <div className="form-wrapper">
      <h2>Data Entry Form</h2>
      <form onSubmit={onSubmit} onReset={onReset}>
        <fieldset>
          <legend>Personal Information</legend>

          <div className="row">
            <div className="column">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="Enter email"
                value={formData.email}
                onChange={onChange}
                required
              />
            </div>

            <div className="column">
              <label htmlFor="fullName">Full Name</label>
              <input
                id="fullName"
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={onChange}
                required
              />
            </div>
          </div>
        </fieldset>

        <fieldset>
          <legend>Address</legend>

          <label htmlFor="address">Address</label>
          <input
            id="address"
            type="text"
            name="address"
            placeholder="1234 Main St"
            value={formData.address}
            onChange={onChange}
            required
          />

          <label htmlFor="address2">Address 2</label>
          <input
            id="address2"
            type="text"
            name="address2"
            placeholder="Apartment, studio, or floor"
            value={formData.address2}
            onChange={onChange}
          />

          <div className="row">
            <div className="column">
              <label htmlFor="city">City</label>
              <input
                id="city"
                type="text"
                name="city"
                value={formData.city}
                onChange={onChange}
                required
              />
            </div>

            <div className="column">
              <label htmlFor="province">Province</label>
              <select
                id="province"
                name="province"
                value={formData.province}
                onChange={onChange}
                required
              >
                <option value="">Choose...</option>
                <option value="Ontario">Ontario</option>
                <option value="Quebec">Quebec</option>
                <option value="Alberta">Alberta</option>
                <option value="British Columbia">British Columbia</option>
                <option value="Nova Scotia">Nova Scotia</option>
              </select>
            </div>

            <div className="column">
              <label htmlFor="postalCode">Postal Code</label>
              <input
                id="postalCode"
                type="text"
                name="postalCode"
                value={formData.postalCode.toUpperCase()}
                onChange={onChange}
                placeholder="A1A 1A1"
                maxLength={7}
                required
              />
            </div>
          </div>
        </fieldset>

        <div className="checkbox">
          <input
            id="agreeTerms"
            type="checkbox"
            name="agreeTerms"
            checked={formData.agreeTerms}
            onChange={onChange}
          />
          <label htmlFor="agreeTerms">I agree to the Terms & Conditions</label>
        </div>

        <div className="button-group">
          <button type="submit">Submit</button>
          <button type="reset" className="secondary">
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}
