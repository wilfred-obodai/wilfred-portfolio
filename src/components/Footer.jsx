import { FaGithub, FaLinkedin, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

function Footer() {
  return (
    <footer className="footer">
      <div className="socials">
        <a href="https://github.com/wilfred-obodai" target="_blank" rel="noreferrer">
          <FaGithub />
        </a>

        <a
          href="https://www.linkedin.com/in/wilfred-obodai"
          target="_blank"
          rel="noreferrer"
        >
          <FaLinkedin />
        </a>

        <a
          href="https://www.instagram.com/wilfred_obodai"
          target="_blank"
          rel="noreferrer"
        >
          <FaInstagram />
        </a>

        <a href="https://x.com/wilfred_obodai" target="_blank" rel="noreferrer">
          <FaXTwitter />
        </a>

        <a
          href="https://wa.me/233595302008"
          target="_blank"
          rel="noreferrer"
        >
          <FaWhatsapp />
        </a>
      </div>

      <p>© {new Date().getFullYear()} Wilfred Obodai</p>
    </footer>
  );
}

export default Footer;
