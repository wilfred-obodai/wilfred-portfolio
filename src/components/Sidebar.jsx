import { Link } from "react-router-dom";

function Sidebar({ isOpen, toggleSidebar }) {
  return (
    <div style={{ ...styles.sidebar, left: isOpen ? "0" : "-220px" }}>
      <button onClick={toggleSidebar} style={styles.closeBtn}>✕</button>

      <Link to="/" onClick={toggleSidebar}>Home</Link>
      <Link to="/about" onClick={toggleSidebar}>About</Link>
      <Link to="/skills" onClick={toggleSidebar}>Skills</Link>
      <Link to="/contact" onClick={toggleSidebar}>Contact</Link>
    </div>
  );
}

const styles = {
  sidebar: {
    position: "fixed",
    top: 0,
    width: "220px",
    height: "100%",
    backgroundColor: "#f1f3f4",
    padding: "20px",
    transition: "0.3s",
    zIndex: 1000,
  },
  closeBtn: {
    background: "none",
    border: "none",
    fontSize: "20px",
    marginBottom: "20px",
    cursor: "pointer",
  },
};

export default Sidebar;
