import { UserProvider } from "../contexts/UserProvider";
import { useUser } from "../contexts/UserContext";

import { ScrollFadeInUp } from "../components/ScrollFadeIn.tsx";
import DropdownMenu from "../components/DropdownMenu.tsx";
import { Header } from "../components/Header.tsx";
import { Footer } from "../components/Footer.tsx";
import { ENV } from "../config/env";
import { GITHUB_URL } from "../constants/url";
import "../styles/pages/home.css";

import level5Img from "../assets/levels/star05.svg";
import level4Img from "../assets/levels/star04.svg";
import level3Img from "../assets/levels/star03.svg";
import level2Img from "../assets/levels/star02.svg";

import seikyuImg from "../assets/works/seikyu.jpg";
import serverImg from "../assets/works/server.jpg";
import seizoImg from "../assets/works/seizo.jpg";
import copyImg from "../assets/works/copy.jpg";

import logoIconImg from "../assets/logo_icon.svg";

import logoLightImg from "../assets/logo_light.svg";

function HomeContent() {
  const { user, isLoading, errorMessage } = useUser();

  if (isLoading) return <div className="p-8 text-center">読み込み中...</div>;

  return (
    <>
      <div>
        <Header />
        {errorMessage ? (
          <div className="pt-6 px-3 text-left">{errorMessage}</div>
        ) : (
          <div>
            <div className="home-title-block-setting home-title-block-background-shadow header-bottom-content">
              <div className="home-titleandlogo-fade-up">
                <img
                  src={logoLightImg}
                  alt="ポートフォリオサイト"
                  className="md:h-53 max-md:h-48 object-contain m-auto"
                />
                <h1 className="font-amatic-sc home-title-setting">
                  {ENV.VITE_MY_FIRST_NAME} {ENV.VITE_MY_LAST_NAME}'s Portfolio
                </h1>
                <h2 className="font-amatic-sc home-title-setting">
                  {'" System Engineer "'}
                </h2>
                <p className="home-greeting-setting">
                  ようこそ、{user?.company_name ?? ""}様
                </p>
              </div>
            </div>
            <div className="page-view-setting">
              {/* プロフィール */}
              <div className="home-profile-setting mb-12" id="profile">
                <ScrollFadeInUp>
                  <h2 className="font-amatic-sc">{"{ Profile }"}</h2>
                  <DropdownMenu>
                    <div className="text-left">
                      <p>
                        ITエンジニア歴4年目の{ENV.VITE_MY_FULL_NAME}と申します。
                        <br />
                        私は20歳(2023年4月～)から現職に就き今はやりがいを持ってエンジニアの仕事をしています。ですが昔からエンジニアになりたい！というわけではありませんでした。
                      </p>
                      <h3 className="mt-2.5">●高校時代</h3>
                      <p>
                        高校生の頃は総合学科の機械系のコースに進みましたが、
                        デザインの勉強をしたいと思い色々と悩んだ結果三年生の進級と同時にデザイン系の通信制高校に転校しました。
                        <br />
                        元の学校のままではデザイン系のコースに変わることができない等もあり転校と決断しましたが、
                        当時は真剣に悩み過ぎてしまい、今振り返ると「もう少し肩の荷を下ろしていれば、視野が広がってさらに良い選択ができたかもしれない」と少し思います。
                        <br />
                        ですが現在はその時の教訓から物事を一歩引いて
                        <span className="font-black-setting">
                          「幅広く捉えて行動する」
                        </span>
                        ことと、
                        <span className="font-black-setting">
                          「とにかく真面目に頑張れば、あとは何とかなる！」
                        </span>
                        の精神で困難な課題にもポジティブかつ誠実に取り組んでおります。
                      </p>
                      <h3 className="mt-2.5">●専門学校時代</h3>
                      <p>
                        その後、系列の専門学校のCGデザイナー専攻(ゲーム系)へ進学しました。
                        3DCGについて色々なことを学び2年間やりがいを持って全力で勉学に励んだ結果、皆勤賞をいただくこともできました。
                        <br />
                        転機となったのは、授業でのチーム制作でした。プログラマー専攻のメンバーと深く関わる中で、
                        彼らの仕事を知るうちに「プログラミングめっちゃ楽しそう！」と思うようになりました。
                        <br />
                        そこから個人でもプログラムを触り始めてみると更にプログラミングが面白いものと気付き、これがきっかけで私はエンジニアの道を歩み始めました。
                      </p>
                      <h3 className="mt-2.5">●在職中の企業に入社～現在まで</h3>
                      <p>
                        入社当初はプログラミングを学ぶ研修から始まり、実務では医療機関の請求統合システムやLAMP環境でのWebサーバー構築など、さまざまな業務に携わりながら多様な経験と技術を吸収してきました。
                        <br />
                        これまでのキャリアの中で反省点は多くありますが、過去のすべての選択があったからこそ、現在は前向きなマインドと目標を持って仕事ができているため、一切の後悔はありません。
                        <br />
                        そして私の目標は
                        <span className="font-black-setting">
                          「困難な課題に対しても、真摯に向き合って解決へと導けるエンジニア」
                        </span>
                        になることです。
                        そのためには更にエンジニアとして技術を磨きながら、いずれはリーダー・マネジメントの領域も経験したいと考えています。そして何より私は
                        <span className="font-black-setting">
                          任された仕事は必ず最後までやり遂げる
                        </span>
                        気持ちで仕事をしています。これからもそれを絶対に曲げずに責任感を持って、どんな業務でも真摯に取り組みます。
                      </p>
                      <div className="pt-5">
                        <p>
                          私の経歴を長々と書きましたが、ご覧いただきありがとうございました。
                        </p>
                      </div>
                    </div>
                  </DropdownMenu>
                </ScrollFadeInUp>
              </div>

              {/* スキル */}
              <div className="mb-12" id="skills">
                <ScrollFadeInUp>
                  <div className="mb-5.5">
                    <h2 className="font-amatic-sc">{"/* Skills */"}</h2>
                  </div>
                </ScrollFadeInUp>
                <ScrollFadeInUp>
                  <div className="mb-9.5">
                    <div className="mb-4">
                      <h3 className="font-bold-setting">-- Desktop App --</h3>
                    </div>
                    <div className="mb-2.5">
                      <p className=" home-skills-desc-setting home-text-setting">
                        開発キャリアの大半において、
                        <br className="home-skills-br-setting" />
                        デスクトップアプリ開発およびサードパーティ製ツールを使用してきました。
                        <br />
                        基礎的な実装から応用的な設計・開発まで一貫して対応可能です。
                      </p>
                    </div>
                    <table className="mx-auto">
                      <thead>
                        <tr>
                          <th className="font-bold-setting home-skills-table-setting home-skills-desktopapp-left-comp-width">
                            技術
                          </th>
                          <th className="font-bold-setting home-skills-table-setting  w-60">
                            活用期間
                          </th>
                          <th className="font-bold-setting home-skills-table-setting w-60">
                            スキルレベル
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="home-skills-table-setting">
                            <span className="font-bold-setting">
                              C# <br className="sm:hidden" />/ WinForms
                            </span>
                            <span className="home-skills-subtext-size">
                              <br />
                              (.NET)
                            </span>
                          </td>
                          <td className="home-skills-table-setting">3年</td>
                          <td className="home-skills-table-setting">
                            <div>
                              <img
                                src={level5Img}
                                alt="星5"
                                className="home-skills-star-setting"
                              />
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td className="home-skills-table-setting">
                            <span className="font-bold-setting">
                              VB.NET <br className="sm:hidden" />/ WinForms
                            </span>
                            <span className="home-skills-subtext-size">
                              <br />
                              (.NET Framework)
                            </span>
                          </td>
                          <td className="home-skills-table-setting">1年</td>
                          <td className="home-skills-table-setting">
                            <div className="home-skills-row-height">
                              <img
                                src={level4Img}
                                alt="星4"
                                className="home-skills-star-setting"
                              />
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td className="home-skills-table-setting">
                            <span className="font-bold-setting">
                              Infragistics
                            </span>
                            <span className="home-skills-subtext-size">
                              <br />
                              (UI/UX
                              <br className="sm:hidden" />
                              開発ツール)
                            </span>
                          </td>
                          <td className="home-skills-table-setting">2年半</td>
                          <td className="home-skills-table-setting">
                            <div className="home-skills-row-height">
                              <img
                                src={level4Img}
                                alt="星4"
                                className="home-skills-star-setting"
                              />
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td className="home-skills-table-setting">
                            <span className="font-bold-setting">
                              FastReport
                            </span>
                            <span className="home-skills-subtext-size">
                              <br />
                              (帳票作成
                              <br className="sm:hidden" />
                              ツール)
                            </span>
                          </td>
                          <td className="home-skills-table-setting">1年</td>
                          <td className="home-skills-table-setting">
                            <div className="home-skills-row-height">
                              <img
                                src={level3Img}
                                alt="星3"
                                className="home-skills-star-setting"
                              />
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td className="home-skills-table-setting">
                            <span className="font-bold-setting">
                              SAP Crystal Reports
                            </span>
                            <span className="home-skills-subtext-size">
                              <br />
                              (帳票作成
                              <br className="sm:hidden" />
                              ツール)
                            </span>
                          </td>
                          <td className="home-skills-table-setting">1年</td>
                          <td className="home-skills-table-setting">
                            <div className="home-skills-row-height">
                              <img
                                src={level3Img}
                                alt="星3"
                                className="home-skills-star-setting"
                              />
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </ScrollFadeInUp>
                <div className="home-skills-flex-setting">
                  <ScrollFadeInUp>
                    <div className="mb-9.5">
                      <div className="mb-4">
                        <h3 className="font-bold-setting">-- Front End --</h3>
                      </div>
                      <div className="mb-2.5">
                        <p className="home-skills-desc-setting home-text-setting">
                          Webサイトの更新・運用業務に加え、
                          <br className="home-skills-br-setting" />
                          社内向け簡易チャットツールの開発を経験してきました。
                          <br />
                          培った基礎知識を活かし、0からのサイト・ツール構築が可能です。
                        </p>
                      </div>
                      <table className="mx-auto">
                        <thead>
                          <tr>
                            <th className="font-bold-setting home-skills-table-setting home-skills-left-comp-width">
                              技術
                            </th>
                            <th className="font-bold-setting home-skills-table-setting home-skills-frontend-width">
                              活用期間
                            </th>
                            <th className="font-bold-setting home-skills-table-setting home-skills-frontend-width">
                              スキルレベル
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="home-skills-table-setting">
                              <span className="font-bold-setting">HTML</span>
                            </td>
                            <td className="home-skills-table-setting">2年</td>
                            <td className="home-skills-table-setting">
                              <div className="home-skills-row-height">
                                <img
                                  src={level4Img}
                                  alt="星4"
                                  className="home-skills-star-setting"
                                />
                              </div>
                            </td>
                          </tr>
                          <tr>
                            <td className="home-skills-table-setting">
                              <span className="font-bold-setting">CSS</span>
                            </td>
                            <td className="home-skills-table-setting">2年</td>
                            <td className="home-skills-table-setting">
                              <div className="home-skills-row-height">
                                <img
                                  src={level4Img}
                                  alt="星4"
                                  className="home-skills-star-setting"
                                />
                              </div>
                            </td>
                          </tr>
                          <tr>
                            <td className="home-skills-table-setting">
                              <span className="font-bold-setting">
                                JavaScript
                              </span>
                            </td>
                            <td className="home-skills-table-setting">半年</td>
                            <td className="home-skills-table-setting">
                              <div className="home-skills-row-height">
                                <img
                                  src={level3Img}
                                  alt="星3"
                                  className="home-skills-star-setting"
                                />
                              </div>
                            </td>
                          </tr>
                          <tr>
                            <td className="home-skills-table-setting">
                              <span className="font-bold-setting">React</span>
                              <span className="home-skills-subtext-size">
                                <br />
                                (TypeScript)
                              </span>
                            </td>
                            <td className="home-skills-table-setting">半年</td>
                            <td className="home-skills-table-setting">
                              <div className="home-skills-row-height">
                                <img
                                  src={level3Img}
                                  alt="星3"
                                  className="home-skills-star-setting"
                                />
                              </div>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </ScrollFadeInUp>
                  <ScrollFadeInUp>
                    <div className="mb-9.5">
                      <div className="mb-4">
                        <h3 className="font-bold-setting">-- Back End --</h3>
                      </div>
                      <div className="mb-2.5">
                        <p className="home-skills-desc-setting home-text-setting">
                          Webサイト運用業務やサーバー上でのiniファイルを用いたPHP制御、
                          <br className="home-skills-br-setting" />
                          本サイトの個人開発等で経験してきました。
                          <br />
                          セキュリティ面を意識したサーバーレベルでの実装が可能です。
                        </p>
                      </div>
                      <table className="mx-auto">
                        <thead>
                          <tr>
                            <th className="font-bold-setting home-skills-table-setting home-skills-left-comp-width">
                              技術
                            </th>
                            <th className="font-bold-setting home-skills-table-setting home-skills-frontend-width">
                              活用期間
                            </th>
                            <th className="font-bold-setting home-skills-table-setting home-skills-frontend-width">
                              スキルレベル
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="home-skills-table-setting">
                              <span className="font-bold-setting">
                                PHP5 / 8
                              </span>
                            </td>
                            <td className="home-skills-table-setting">1年半</td>
                            <td className="home-skills-table-setting">
                              <div className="home-skills-row-height">
                                <img
                                  src={level3Img}
                                  alt="星3"
                                  className="home-skills-star-setting"
                                />
                              </div>
                            </td>
                          </tr>
                          <tr>
                            <td className="home-skills-table-setting">
                              <span className="font-bold-setting">Python</span>
                            </td>
                            <td className="home-skills-table-setting">半年</td>
                            <td className="home-skills-table-setting">
                              <div className="home-skills-row-height">
                                <img
                                  src={level2Img}
                                  alt="星2"
                                  className="home-skills-star-setting"
                                />
                              </div>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </ScrollFadeInUp>
                </div>
                <div className="home-skills-flex-setting">
                  <ScrollFadeInUp>
                    <div className="mb-9.5">
                      <div className="mb-4">
                        <h3 className="font-bold-setting">-- DB --</h3>
                      </div>
                      <div className="mb-2.5">
                        <p className="home-skills-desc-setting home-text-setting">
                          DBの異なる開発が多かったため、
                          <br className="home-skills-br-setting" />
                          個々の特徴や各管理ツールも習得できました。
                          <br />
                          複雑なSQLの実装に加え、
                          <br className="home-skills-br-setting" />
                          将来の仕様変更やリレーションを意識した設計が可能です。
                        </p>
                      </div>
                      <table className="mx-auto">
                        <thead>
                          <tr>
                            <th className="font-bold-setting home-skills-table-setting home-skills-left-comp-width">
                              技術
                            </th>
                            <th className="font-bold-setting home-skills-table-setting home-skills-frontend-width">
                              活用期間
                            </th>
                            <th className="font-bold-setting home-skills-table-setting home-skills-frontend-width">
                              スキルレベル
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="home-skills-table-setting">
                              <span className="font-bold-setting">MySQL</span>
                            </td>
                            <td className="home-skills-table-setting">2年</td>
                            <td className="home-skills-table-setting">
                              <div className="home-skills-row-height">
                                <img
                                  src={level4Img}
                                  alt="星4"
                                  className="home-skills-star-setting"
                                />
                              </div>
                            </td>
                          </tr>
                          <tr>
                            <td className="home-skills-table-setting">
                              <span className="font-bold-setting">
                                PostgreSQL
                              </span>
                            </td>
                            <td className="home-skills-table-setting">1年</td>
                            <td className="home-skills-table-setting">
                              <div className="home-skills-row-height">
                                <img
                                  src={level4Img}
                                  alt="星4"
                                  className="home-skills-star-setting"
                                />
                              </div>
                            </td>
                          </tr>
                          <tr>
                            <td className="home-skills-table-setting">
                              <span className="font-bold-setting">
                                SQLServer
                              </span>
                            </td>
                            <td className="home-skills-table-setting">1年</td>
                            <td className="home-skills-table-setting">
                              <div className="home-skills-row-height">
                                <img
                                  src={level3Img}
                                  alt="星3"
                                  className="home-skills-star-setting"
                                />
                              </div>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </ScrollFadeInUp>
                  <ScrollFadeInUp>
                    <div className="mb-9.5">
                      <div className="mb-4">
                        <h3 className="font-bold-setting">
                          -- Infrastructure --
                        </h3>
                      </div>
                      <div className="mb-2.5">
                        <p className="home-skills-desc-setting home-text-setting">
                          LAMP環境構築(各PHPバージョンの最適化等)や
                          <br className="home-skills-br-setting" />
                          AWS
                          CLIを用いた各サービスのリソース管理等を経験してきました。
                          <br />
                          インフラ初期構築からWebサーバー運用まで
                          <br className="home-skills-br-setting" />
                          一貫して対応可能です。
                        </p>
                      </div>
                      <table className="mx-auto">
                        <thead>
                          <tr>
                            <th className="font-bold-setting home-skills-table-setting home-skills-left-comp-width">
                              技術
                            </th>
                            <th className="font-bold-setting home-skills-table-setting home-skills-frontend-width">
                              活用期間
                            </th>
                            <th className="font-bold-setting home-skills-table-setting home-skills-frontend-width">
                              スキルレベル
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="home-skills-table-setting">
                              <span className="font-bold-setting">Linux</span>
                              <span className="home-skills-subtext-size">
                                <br />
                                (RedHat系)
                              </span>
                            </td>
                            <td className="home-skills-table-setting">2年</td>
                            <td className="home-skills-table-setting">
                              <div className="home-skills-row-height">
                                <img
                                  src={level4Img}
                                  alt="星4"
                                  className="home-skills-star-setting"
                                />
                              </div>
                            </td>
                          </tr>
                          <tr>
                            <td className="home-skills-table-setting">
                              <span className="font-bold-setting">Apache2</span>
                            </td>
                            <td className="home-skills-table-setting">1年</td>
                            <td className="home-skills-table-setting">
                              <div className="home-skills-row-height">
                                <img
                                  src={level3Img}
                                  alt="星3"
                                  className="home-skills-star-setting"
                                />
                              </div>
                            </td>
                          </tr>
                          <tr>
                            <td className="home-skills-table-setting">
                              <span className="font-bold-setting">AWS</span>
                              <span className="home-skills-subtext-size">
                                <br />
                                (Lambda/RDS等)
                              </span>
                            </td>
                            <td className="home-skills-table-setting">1年</td>
                            <td className="home-skills-table-setting">
                              <div className="home-skills-row-height">
                                <img
                                  src={level3Img}
                                  alt="星3"
                                  className="home-skills-star-setting"
                                />
                              </div>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </ScrollFadeInUp>
                </div>
              </div>

              {/* ワーク */}
              <div className="mb-12" id="works">
                <ScrollFadeInUp>
                  <div className="mb-5.5">
                    <h2 className="font-amatic-sc">{"< Works >"}</h2>
                  </div>
                </ScrollFadeInUp>
                <ScrollFadeInUp>
                  <div className="mb-12 home-works-comp-setting">
                    <div className="home-works-text-space-y">
                      <h3 className="font-bold-setting">
                        -- 請求統合システム --
                      </h3>
                    </div>
                    <div className="home-works-flex-setting">
                      <div className="home-works-img-block-setting">
                        <img
                          src={seikyuImg}
                          alt="医療機関の請求統合システム"
                          className="home-works-img-setting"
                        />
                      </div>
                      <div className="text-left home-works-text-setting home-text-setting">
                        <div className="home-works-text-space-y">
                          <h3 className="font-bold-setting">●アサイン期間</h3>
                          <p className="home-works-text-space-x">
                            2024年2月～2025年8月
                          </p>
                        </div>
                        <div className="home-works-text-space-y">
                          <h3 className="font-bold-setting">●使用した技術</h3>
                          <p className="home-works-text-space-x">
                            C#(.NET), PostgreSQL,
                            <br /> Infragistics, FastReport
                          </p>
                        </div>
                        <div className="home-works-text-space-y">
                          <h3 className="font-bold-setting">●システム概要</h3>
                          <p className="home-works-text-space-x">
                            医療機関の「医療」「介護」という2つのカテゴリーからそれぞれの既存システムで出力される請求・領収書を、1つの請求・領収書として統合して出力するデスクトップアプリ
                          </p>
                        </div>
                        <div>
                          <h3 className="font-bold-setting">●業務内容</h3>
                          <p className="home-works-text-space-x">
                            要件定義の段階から開発メンバーとしてアサインし、開発では請求関連情報のCSVデータ読み込み機能や利用者情報のCSVデータ常時読み込み機能(常駐アプリ)、システムの中核となるデータの統合機能等を担当いたしました。
                            <br />
                            残りの約半年ほどは元々リーダーをされていた方がプロジェクトをリリースされたため、お客様のヒアリングから不具合対応、システムが安定稼働するまでのリリース業務をメイン担当として対応させていただきました。
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollFadeInUp>
                <ScrollFadeInUp>
                  <div className="mb-12 home-works-comp-setting">
                    <div className="home-works-text-space-y">
                      <h3 className="font-bold-setting">-- LAMP環境構築 --</h3>
                    </div>
                    <div className="home-works-flex-setting">
                      <div className="text-left home-works-text-setting home-text-setting">
                        <div className="home-works-text-space-y">
                          <h3 className="font-bold-setting">●アサイン期間</h3>
                          <p className="home-works-text-space-x">
                            合計 約1年間 (同期間内に計4回の環境構築経験)
                          </p>
                        </div>
                        <div className="home-works-text-space-y">
                          <h3 className="font-bold-setting">●使用した技術</h3>
                          <p className="home-works-text-space-x">
                            Linux(RedHat系), Apache, MySQL,
                            <br />
                            PHP5 / 8,PHPMyAdmin
                          </p>
                        </div>
                        <div className="home-works-text-space-y">
                          <h3 className="font-bold-setting">●システム概要</h3>
                          <p className="home-works-text-space-x">
                            稼働中であるLinuxサーバーの一部機能がサポート対象外となり、それに伴うセキュリティリスクを回避するために構築したLAMP環境(VPSサーバー)
                          </p>
                        </div>
                        <div>
                          <h3 className="font-bold-setting">●業務内容</h3>
                          <p className="home-works-text-space-x">
                            FTPを初めとするWebサーバーに必要な機能のインストールと各種設定を担当いたしました。
                            <br />
                            本業務は古くから稼働しているWebサイトのサーバー移転を目的としていたためPHPの5系をインストールする必要がありましたが、yumのリポジトリには存在しないバージョンということもありソースからコンパイル・ビルドしてインストールしました。
                            <br />
                            更にPHPMyAdminはサポート対象バージョンの使用を想定していたため、PHPの5系と8系を同居させてドメインごとに使い分けれるように各バージョンの設定の特徴を調査し、ドメインごとのPort番号調整等も行ってWebサーバーを構築しました。
                          </p>
                        </div>
                      </div>
                      <div className="home-works-img-block-setting home-works-flex-order-setting">
                        <img
                          src={serverImg}
                          alt="Webサーバー(LAMP環境)構築"
                          className="home-works-img-setting"
                        />
                      </div>
                    </div>
                  </div>
                </ScrollFadeInUp>
                <ScrollFadeInUp>
                  <div className="mb-12 home-works-comp-setting">
                    <div className="home-works-text-space-y">
                      <h3 className="font-bold-setting">
                        -- 在庫管理システム --
                      </h3>
                    </div>
                    <div className="home-works-flex-setting">
                      <div className="home-works-img-block-setting">
                        <img
                          src={seizoImg}
                          alt="製造会社の在庫管理システム"
                          className="home-works-img-setting"
                        />
                      </div>
                      <div className="text-left home-works-text-setting home-text-setting">
                        <div className="home-works-text-space-y">
                          <h3 className="font-bold-setting">●アサイン期間</h3>
                          <p className="home-works-text-space-x">
                            2025年9月～2026年1月
                          </p>
                        </div>
                        <div className="home-works-text-space-y">
                          <h3 className="font-bold-setting">●使用した技術</h3>
                          <p className="home-works-text-space-x">
                            VB.NET(.NET Framework), C#(.NET),
                            <br />
                            SQLServer, Infragistics,
                            <br className="home-works-seizo-br-setting" />
                            SAP Crystal Reports
                          </p>
                        </div>
                        <div className="home-works-text-space-y">
                          <h3 className="font-bold-setting">●システム概要</h3>
                          <p className="home-works-text-space-x">
                            各拠点において材料の輸入時期(為替)に伴う売上・利益の差異を社内で平均化して算出、アプリ上で確認・帳票出力(PDF)ができるデスクトップアプリ
                            <br />
                            (VB.NETで開発された既存のデスクトップアプリの拡張システム)
                          </p>
                        </div>
                        <div>
                          <h3 className="font-bold-setting">●業務内容</h3>
                          <p className="home-works-text-space-x">
                            新規画面の追加はC#、既存画面の機能拡張ではVB.NETと開発する機能ごとに言語を使い分けて実装し、試験の計画・実施からリリース工程まで一貫して担当いたしました。
                            <br />
                            実装フェーズでは円・ドル単位両方の入力に対応した材料の単価・数量入力画面や円単位算出後の一覧表示画面、拠点ごとに輸入した材料の単価平均化後の棚卸一覧表(PDF)出力機能を担当いたしました。
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollFadeInUp>
                <ScrollFadeInUp>
                  <div className="mb-12 home-works-comp-setting">
                    <div className="home-works-text-space-y">
                      <h3 className="font-bold-setting">
                        -- リモート印刷システム --
                      </h3>
                      <p className="font-bold-setting text-[1.2rem]">&</p>
                      <h3 className="font-bold-setting">
                        -- 入室管理システム --
                      </h3>
                    </div>
                    <div className="home-works-flex-setting">
                      <div className="text-left home-works-text-setting home-text-setting">
                        <div className="home-works-text-space-y">
                          <h3 className="font-bold-setting">●アサイン期間</h3>
                          <p className="home-works-text-space-x">
                            2026年2月～2027年3月 (予定)
                          </p>
                        </div>
                        <div className="home-works-text-space-y">
                          <h3 className="font-bold-setting">●使用した技術</h3>
                          <p className="home-works-text-space-x">
                            AWS(EC2/RDS等), VBA
                          </p>
                        </div>
                        <div className="home-works-text-space-y">
                          <h3 className="font-bold-setting">●システム概要</h3>
                          <p className="home-works-text-space-x">
                            ●リモート印刷システム
                          </p>
                          <p className="home-works-text-space-x-l">
                            OneDriveやGoogleDrive等のクラウドのデータを複合機に対してリモートで印刷(ドライバー不要)、スキャンしたデータを即時にクラウドに保存等ができるWebアプリ
                          </p>
                          <p className="home-works-text-space-x">
                            ●入室管理システム
                          </p>
                          <p className="home-works-text-space-x-l">
                            社内に設置されているゲートの入室に必要なカードキーの発行で使用するCSV出力や入室権限(どのゲートが通過可能か)の管理等を行うWebアプリ
                          </p>
                        </div>
                        <div>
                          <h3 className="font-bold-setting">●業務内容</h3>
                          <p className="home-works-text-space-x">
                            初めにアサインしたリモート印刷システムではリリース業務やインシデント対応等の運用・メンテナンスを担当しておりました。
                            <br />
                            リリース業務ではダウンタイムを設けず同環境を並行で稼働させるブルーグリーンデプロイを採用しており、数日間に及ぶ膨大なリリース手順が存在します。
                            <br />
                            これら全ての工程を完璧に習得した上で、インシデント対応と同様に迅速な業務の遂行に努めていました。
                            <br />
                            リモート印刷システムは2027年4月にサービス終了となるため、今後リリース業務は発生しない想定となっています。
                            <br />
                            サービス終了に伴う作業量減少が見込まれ、以前から開発が進められていた入室管理システムと2026年9月から兼任する方針となりました。
                            <br />
                            <br />
                            ですがリモート印刷システムではPHPの脆弱性による緊急リリースやAWS
                            Trusted
                            Advisorで警告されているセキュリティの改善業務等が発生したため、今後の業務を担当していただく新たなメンバーの増員となりました。
                            <br />
                            現在はリモート印刷システムのインシデントや緊急リリースの対応、新メンバーの教育係を担当しながら入室管理システムの単体試験書の作成や試験実施を兼任して担当しております。
                          </p>
                        </div>
                      </div>
                      <div className="home-works-img-block-setting home-works-flex-order-setting">
                        <img
                          src={copyImg}
                          alt="複合機のリモート印刷システム"
                          className="home-works-img-setting"
                        />
                      </div>
                    </div>
                  </div>
                </ScrollFadeInUp>
                <ScrollFadeInUp>
                  <div className="mb-12">
                    <div className="home-works-text-space-y">
                      <h3 className="font-bold-setting">
                        -- このサイトについて --
                      </h3>
                    </div>
                    <div className="text-left home-works-text-setting home-text-setting">
                      <div className="home-works-text-space-y">
                        <h3 className="font-bold-setting">●制作期間</h3>
                        <p className="home-works-text-space-x">
                          2026年8月～2026年12月
                        </p>
                      </div>
                      <div className="home-works-text-space-y">
                        <h3 className="font-bold-setting">●使用した技術</h3>
                        <p className="home-works-text-space-x">
                          C#(.NET), HTML, CSS(Tailwind CSS),
                          <br className="home-works-br-setting" /> TypeScript,
                          Python(FastAPI),
                          <br className="home-works-br-setting" />{" "}
                          AWS(Lambda/RDS等), Docker
                        </p>
                      </div>
                      <div className="home-works-text-space-y">
                        <h3 className="font-bold-setting">●制作の目的</h3>
                        <p className="home-works-text-space-x">
                          私のスキルや実績を皆様にご確認いただくことを大前提とし、その上で、これまでのキャリアで培った経験と新たに学んだスキルの実践的なアウトプットを行う場として本サイトを制作しました。
                          <br />
                          <br />
                          元々Web開発を勉強したい＋ポートフォリオを制作したいという気持ちでWebポートフォリオを制作しましたが、一番の懸念点が私自身の個人情報の漏洩でした。
                          <br />
                          そこでログイン認証を構築し、ログイン用アカウントの管理をデスクトップアプリ(C#)として開発することによって
                          <span className="font-black-setting">
                            更なるスキルアップ
                          </span>
                          と
                          <span className="font-black-setting">
                            セキュリティ(個人情報とアカウント管理の両方で)強化
                          </span>
                          につながると思い、本サイトの構成といたしました。
                        </p>
                      </div>
                      <div className="home-works-text-space-y">
                        <h3 className="font-bold-setting">●システム詳細</h3>
                        <p className="home-works-text-space-x">●開発環境</p>
                        <p className="home-works-text-space-x-l">
                          ローカルにDocker Desktop＋WSL2で
                          Linux(RedHat系)環境を構築
                        </p>
                        <p className="home-works-text-space-x">●本番環境</p>
                        <p className="home-works-text-space-x-l">
                          サーバーレスのAWS Lambdaでサイトを運用、
                          DBはMySQLをAWS RDSで構築
                        </p>
                        <p className="home-works-text-space-x">
                          ●アカウント管理ツール
                        </p>
                        <p className="home-works-text-space-x-l">
                          アカウントの追加や削除、パスワード変更やログイン履歴を一括管理可能なデスクトップアプリ
                        </p>
                      </div>
                      <div>
                        <h3 className="font-bold-setting">●ソースURL</h3>
                        <a
                          href={GITHUB_URL.WEB_PORTFOLIO}
                          target="_blank"
                          className="home-works-text-space-x link-text-setting"
                        >
                          Web App
                        </a>
                        <a
                          href={GITHUB_URL.PORTFOLIO_MANAGER}
                          target="_blank"
                          className="home-works-text-space-x link-text-setting"
                        >
                          Desktop App
                        </a>
                      </div>
                    </div>
                  </div>
                </ScrollFadeInUp>
              </div>

              {/* コンタクト */}
              <div className="mb-12" id="contact">
                <ScrollFadeInUp>
                  <div className="mb-5.5">
                    <h2 className="font-amatic-sc">{"[ Contact ]"}</h2>
                  </div>
                  <div className="mb-5.5">
                    <p>
                      お問い合わせ又はお仕事のご依頼はこちらから、お気軽にご連絡ください。
                    </p>
                  </div>

                  <a
                    href={`mailto:${ENV.VITE_MY_EMAIL}`}
                    className="link-text-setting text-center"
                  >
                    <img
                      src={logoIconImg}
                      alt="ロゴアイコン"
                      className="home-contact-img-setting inline"
                    />
                    <br />
                    <p className="inline">{ENV.VITE_MY_EMAIL}</p>
                  </a>
                </ScrollFadeInUp>
              </div>
            </div>
            <Footer />
          </div>
        )}
      </div>
    </>
  );
}

export function Home() {
  return (
    <UserProvider>
      <HomeContent />
    </UserProvider>
  );
}

export default Home;
