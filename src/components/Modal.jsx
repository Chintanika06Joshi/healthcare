import React from "react";

export default function Modal({ open, onClose, title, children, actions }) {
  if (!open) return null;
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal slide-up" onClick={(e)=>e.stopPropagation()}>
        {title && <h3>{title}</h3>}
        <div>{children}</div>
        <div className="modal-actions">
          {actions}
        </div>
      </div>
    </div>
  );
}
