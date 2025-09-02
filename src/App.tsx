import React, { useState } from "react";

// component
import SendContact from "./toast/SendContact";

type TFormField = {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
};

const App = () => {
  const [notif, setNotif] = useState<boolean>(false);
  const [input, setInput] = useState<TFormField>({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });
  const [warning, setWarning] = useState<string | null>("");

  const submitForm = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    setNotif(true);
    setTimeout(() => {
      window.location.reload();
      setNotif(false);
    }, 2000);
  };

  const handleOnChange = (
    e:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setInput((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="container-fluid d-flex justify-content-center align-items-center vertical-size form-theme p-5">
      <form
        onSubmit={submitForm}
        className="container form-container p-4 rounded-2"
      >
        <div className="row mb-3">
          <div className="col-12 fs-4 fw-semibold">Contact Us</div>
        </div>
        <div className="row mb-2">
          <div className="col-12 col-sm-6">
            <label className="label-font-color mb-1">First Name *</label>
            <input
              type="text"
              className="w-100 py-1 ps-2 rounded-1 outline-none border-1 "
              name="firstName"
              value={input.firstName}
              onChange={handleOnChange}
              onFocus={() => setWarning("firstName")}
              onBlur={() => setWarning("")}
              required
            />
            {warning === "firstName" && (
              <p className="warning m-0">First name required</p>
            )}
          </div>
          <div className="col-12 col-sm-6 ">
            <label className="label-font-color mb-1">Last Name *</label>
            <input
              type="text"
              className="w-100 py-1 ps-2 rounded-1 outline-none border-1"
              name="lastName"
              value={input.lastName}
              onChange={handleOnChange}
              onFocus={() => setWarning("lastName")}
              onBlur={() => setWarning("")}
              required
            />
            {warning === "lastName" && (
              <p className="warning m-0">Last name required</p>
            )}
          </div>
        </div>
        <div className="row mb-2">
          <div className="col-12">
            <label className="label-font-color mb-1">Email Address *</label>
            <input
              type="email"
              className="w-100 py-1 ps-2 rounded-1 outline-none border-1"
              name="email"
              value={input.email}
              onChange={handleOnChange}
              onFocus={() => setWarning("email")}
              onBlur={() => setWarning("")}
              required
            />
            {warning === "email" && (
              <p className="warning m-0">Email address required</p>
            )}
          </div>
        </div>
        <div className="row mb-2">
          <label className="label-font-color mb-1">Query Type *</label>
          <div className="col-12 col-sm-6 mb-2 mb-sm-0">
            <div className="form-check radio-btn rounded-1">
              <label
                className="form-check-label w-100 cursor-pointer general"
                htmlFor="radioDefault1"
              >
                <input
                  className="form-check-input"
                  type="radio"
                  name="radioDefault"
                  id="radioDefault1"
                  required
                />
                General Enquiry
              </label>
            </div>
          </div>
          <div className="col-12 col-sm-6 ">
            <div className="form-check radio-btn rounded-1">
              <label
                className="form-check-label w-100 cursor-pointer"
                htmlFor="radioDefault2"
              >
                <input
                  className="form-check-input"
                  type="radio"
                  name="radioDefault"
                  id="radioDefault2"
                />
                Support Request
              </label>
            </div>
          </div>
        </div>
        <div className="row">
          <label className="label-font-color mb-1">Message *</label>
          <div className="col-12">
            <textarea
              className="w-100 rounded-1 outline-none"
              rows={3}
              name="message"
              value={input.message}
              onChange={handleOnChange}
              onFocus={() => setWarning("message")}
              onBlur={() => setWarning("")}
              required
            ></textarea>
            {warning === "message" && (
              <p className="warning m-0">Message required</p>
            )}
          </div>
        </div>
        <div className="row my-3">
          <div className="col-12">
            <div className="form-check">
              <label
                className="form-check-label label-font-color fw-light cursor-pointer"
                htmlFor="checkDefault"
              >
                <input
                  className="form-check-input text-success"
                  type="checkbox"
                  value=""
                  id="checkDefault"
                  required
                />
                I consent to being contacted by the team *
              </label>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <button
              type="submit"
              className="btn btn-success py-1 text-white w-100"
            >
              Submit
            </button>
          </div>
        </div>
      </form>
      <SendContact show={notif} />
    </div>
  );
};

export default App;
