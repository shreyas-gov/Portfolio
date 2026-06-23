const Footer = () => {
  return (
    <footer
      style={{
        textAlign: "center",
        padding: "30px 20px",
        color: "#94a3b8",
        borderTop: "1px solid rgba(255,255,255,0.1)",
      }}
    >
      © {new Date().getFullYear()} <strong>Shreyas Govalkar</strong>. Built with
      ❤️ using React.
    </footer>
  );
};

export default Footer;