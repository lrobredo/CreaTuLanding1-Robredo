import React from "react";

const Footer = () => {
  return (
    <footer className="bg-dark text-light text-center py-3 mt-5 fixed-bottom">
      <p className="mb-0">© {new Date().getFullYear()} Online Shopping</p>
      <div className="mt-2">
        <a href="#" className="text-light mx-2">Instagram</a> |
        <a href="#" className="text-light mx-2">Facebook</a> |
        <a href="#" className="text-light mx-2">Twitter</a>
      </div>
    </footer>
  );
};

export default Footer;
