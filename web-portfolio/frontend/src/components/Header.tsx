import { useNavigate } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import { NAV_ITEMS } from "./navigation";
import { scrollWithOffset } from "./navigation";
import { useUser } from "../contexts/UserContext";
import headerLogoLightImg from "../assets/header_logo_light.svg";
import "../styles/components/header.css";

export const Header: React.FC = () => {
  const navigate = useNavigate();

  const { user } = useUser();

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    navigate("/login");
  };

  return (
    <div>
      <div className="header-block-setting">
        <header className="header-setting header-padding-right-setting">
          <a href="/" className="flex items-center">
            <img
              src={headerLogoLightImg}
              alt="ポートフォリオサイトのロゴ"
              className="h-12 object-contain header-log-size"
            />
          </a>
          <nav>
            <ul className="flex space-x-5">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <HashLink
                    scroll={scrollWithOffset}
                    to={item.path}
                    className={`font-amatic-sc text-xl header-text-setting`}
                  >
                    {item.label}
                  </HashLink>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="font-amatic-sc text-xl text-red-500 cursor-pointer"
                >
                  Logout
                </button>
              </li>
            </ul>
          </nav>
        </header>
        <div className="pb-1 text-right header-padding-right-setting">
          <p className="header-text-setting header-userid-setting">
            UserID：{user?.login_id}
          </p>
        </div>
      </div>
      <div className="header-bottom-content"></div>
    </div>
  );
};
