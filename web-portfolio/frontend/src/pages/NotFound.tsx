import { useNavigate } from "react-router-dom";
import ErrorpageStyles from "../styles/components/errorpage.module.css";

function NotFound() {
  const navigate = useNavigate();

  const handleHomeClick = () => {
    navigate("/");
  };

  return (
    <>
      <div className="background-gradient">
        <div className={ErrorpageStyles["errorpage-background"]}>
          <div className={ErrorpageStyles["errorpage-view-setting"]}>
            <h1>404 NotFound Error</h1>
            <h2>お探しのページは見つかりませんでした</h2>
            <p className="pb-2">
              アクセスしようとしたページは削除されたか、URLが変更された可能性があります。
              <br />
              URLに間違いがないかご確認のうえ、トップページへお戻りください。
            </p>
            <div>
              <button
                onClick={handleHomeClick}
                className={`${ErrorpageStyles["errorpage-button-setting"]} button-setting`}
              >
                トップページへ戻る
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default NotFound;
