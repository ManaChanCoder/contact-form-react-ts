import React from "react";
import "../index.css";

// icon
import checkIcon from "../assets/icon-success-check.svg";

type TSendContact = {
  show: boolean;
};

const SendContact: React.FC<TSendContact> = ({ show }) => {
  return (
    <div
      className="toast-container position-fixed start-50 translate-middle-x"
      style={{ top: "18px" }}
    >
      <div
        id="liveToast"
        className={`toast toast-theme p-3 w-100 ${show ? "show" : ""}`}
        role="alert"
        aria-live="assertive"
        aria-atomic="true"
      >
        <div className="d-flex gap-1 align-items-center ms-2">
          <img src={checkIcon} alt="check-icon" />
          <p className="m-0">Message Sent!</p>
        </div>
        <div className="toast-body">
          Thanks for completing the form. We'll be in touch soon!
        </div>
      </div>
    </div>
  );
};

export default SendContact;
