import React from "react";

const Footer = () => {
  return (
    <footer
      style={{
        background: "#09090b",
        borderTop: "1px solid rgba(255, 255, 255, 0.05)",
        padding: "25px 20px",
        marginTop: "auto",
        textAlign: "center",
      }}
    >
      <h3 style={{ color: "#f97316", margin: "0 0 8px" }}>ShopNext</h3>

      <p
        style={{
          color: "#a1a1aa",
          fontSize: "0.9rem",
          margin: "0 0 8px",
        }}
      >
        Premium E-Commerce Platform
      </p>

      <p
        style={{
          color: "#71717a",
          fontSize: "0.8rem",
          margin: 0,
        }}
      >
        © {new Date().getFullYear()} ShopNext. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
