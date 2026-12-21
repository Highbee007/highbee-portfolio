import Brand from "./Brand";
import Icon from "./Icon";
import { profile } from "../data/profile";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-layout">
        <Brand />
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <a href="#home" className="footer-top">Back to top <Icon name="up" /></a>
      </div>
    </footer>
  );
}
