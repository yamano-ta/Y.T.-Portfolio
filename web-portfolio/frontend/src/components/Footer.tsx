import { ENV } from "../config/env";
import "../styles/components/Footer.css";

export const Footer: React.FC = () => {
  return (
    <div className="footer-setting footer-size">
      <footer>
        <p className="footer-font-setting">
          © 2026 {ENV.VITE_MY_FIRST_NAME} {ENV.VITE_MY_LAST_NAME}
        </p>
      </footer>
    </div>
  );
};
