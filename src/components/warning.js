import React from "react";

export default function warning() {
  return (
    <div className="p-2 ">
      <div className="alert alert-warning alert-dismissible fade show bg-danger border-0 text-white" role="alert">
        <strong>Warning</strong> this website is new so be careful!
        <button
          type="button"
          className="btn-close"
          data-bs-dismiss="alert"
          aria-label="Close"
        ></button>
      </div>
    </div>
  );
}
