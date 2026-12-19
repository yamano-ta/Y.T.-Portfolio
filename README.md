# ログイン認証付きポートフォリオサイト

自分のスキルや実績を皆様にご閲覧いただくポートフォリオサイトです。<br>
サイトとは別にデスクトップアプリでアカウント管理ツールを作成し、DBを介して連携する設計としました。<br>
学習を目的として、設計からデプロイまで一人で制作しました。

**URL**: <https://ytiger-portfolio.com/>（事前に配布しているアカウントとパスワードでログインをお願いします。）

## 機能

Webアプリ側

- ログイン・ログアウト
- スキル・実務経験の閲覧

デスクトップアプリ側

- アカウントの登録・更新・削除
- Webアプリ側のログイン履歴の閲覧

## 使用技術

| 分類           | 技術                            |
| -------------- | ------------------------------- |
| フロントエンド | React 19 / TypeScript / Vite    |
| バックエンド   | python 3 (FastAPI) / Node.js 22 |
| クライアント   | .Net 10 (C# / WinForms)         |
| DB             | MySQL 8.4                       |
| インフラ       | Docker / AWS (Lambda / RDS 等)  |

## 工夫した点

**デスクトップ・Webアプリ連携**: アカウント管理機能をデスクトップアプリ側に切り離すことで、Webアプリ側が総当たり攻撃等などを受けた際も、アカウント情報への被害リスクを最小限に抑えられる設計にしました。<br>
**まとまりのあるWebデザイン**: スキルや実績等の内容を更に細かく分け、それぞれの内容が閲覧しやすいまとまりのあるデザインを意識しました。<br>
**多層的なセキュリティ対策**: パスワードハッシュ化やアカウントロックの採用、Reactの自動エスケープ処理の活用からトークンの有効期限を短めに設定する等の脆弱性対策も徹底しました。

## 今後やりたいこと

Webアプリ側

- お問い合わせフォーム専用ページ作成

デスクトップアプリ側

- アカウントロック手動解除機能 (現在は内部で指定している時間経過で自動解除)

## Webアプリ側のローカル(Windows11)開発環境構築

1. 管理者権限でPowerShell起動

2. 以下コマンド実行でWSL2をインストール
   wsl --install

   「システムを再起動する必要があります。」と表示された場合は、Windowsの再起動をお願いします。

3. 以下URLからDocker Desktopをダウンロードとインストール
   (PC環境に応じたインストーラーをダウンロードしてください。)
   https://www.docker.com/ja-jp/products/docker-desktop/

   Docker Desktopのインストーラーでは Per-user installation と WSL 2 を選択してインストール

4. Docker Desktopを起動して Settings(歯車マーク) > General に移動、
   'Choose Virtual Machine Manager (VMM)'で WSL2 が選択されていることを確認

   違うものが選択されていた場合は WSL2 を選択

5. Settings(歯車マーク) > WSL integration に移動
   'Enable integration with my default WSL distro'でチェックされていることを確認

   チェックされていなければ、チェックを有効にして'Apply & Restart Engine'ボタンを押下

6. VS Codeを起動
   (VS Codeがインストールされていない場合は https://code.visualstudio.com/download からインストール・ダウンロードしてください。また必要であれば Japanese Language Pack for Visual Studio Code(言語パッケージ) をインストールしてください。)

7. 左側の拡張機能アイコン(Ctrl + Shift + X)から、Dev Containers をインストール

8. GitHubからリポジトリをクローンして任意の階層に配置

9. .devcontainer が配置されいている階層をVS Codeで開く

10. VS Code左下の >< ボタンをクリックし、コンテナーで再度開く を選択

    コンテナーで再度開く が正常に動作していなかった場合は以下の確認をお願いします。
    1. コントロールパネルを開いて プログラム > プログラムと機能 > Windowsの機能の有効化または無効化 を選択

    2. 仮想マシン プラットフォーム にチェックされていることを確認
       されていない場合はチェックする
       (再起動を求められた場合はPCの再起動をお願いします。)
    3. 2.の終了時点で正常に動作しない場合、再度 Windowsの機能の有効化または無効化 を開く

    4. Linux 用 Windows サブシステム にチェックされていることを確認
       されていない場合はチェックする
       (再起動を求められた場合はPCの再起動をお願いします。)

11. VS Code上のターミナルを2つ表示させる(＋ ボタンでターミナル追加)

12. 1つ目のターミナルで以下コマンドを順番に実行してバックエンド起動<br>
    cd /workspace/web-portfolio/backend<br>
    cp .env.example .env<br>
    source /workspace/web-portfolio/backend/venv/bin/activate<br>
    uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload

13. 2つ目のターミナルで以下コマンドを順番に実行してフロントエンド実行<br>
    cd /workspace/web-portfolio/frontend<br>
    cp .env.example .env<br>
    npm run dev<br>

<http://localhost:5173> を開くとログイン画面が表示されまが、
Dockerに構築されたDB(MySQL)にテーブルが存在しておらずログインできないため、
URLへアクセスする前に以下の **DB(MySQL) テーブル作成** と **デスクトップアプリ側開発環境構築とアカウント作成** 手順の実施をお願いします。

## DB(MySQL) テーブル作成

1. VS Codeでコンテナーが開かれている状態で <http://localhost:8080> にアクセス

2. PHPMyAdminのログイン画面から以下でログイン

   サーバ：db<br>
   ユーザ名:your_user<br>
   パスワード:your_password

3. データベース dev_portfolio_db を選択して SQL タブを開く

4. ./setup 内の以下SQLを順番に実行
   - 01_CreateTable.txt
   - 02_AlterTable.txt

## デスクトップアプリ側開発環境構築とアカウント作成
※デスクトップアプリは**PortfolioManager**リポジトリで管理しています。ポートフォリオサイトからアクセスしてプロジェクトのクローンをお願いします。

1. **Visual Studio 2026** で ./PortfolioManager/PortfolioManager.slnx を開く
   (ワークロード：「.NET デスクトップ開発」が必要なため、ない場合は Visual Studio のインストーラーからインストールをお願いします。)

2. ./PortfolioManager/appsettings.Development.json.example のファイル名を appsettings.Development.json に変更

3. デバッグ 状態で ▶PortfolioManager のボタンを押下して起動

4. 任意の名前・アカウントID・パスワードを入力して登録

**ここまで実施完了後、<http://localhost:5173> にアクセスするとログイン画面から登録したアカウントID・パスワードでログインが可能です。**
