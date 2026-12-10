FROM almalinux:10

# 必要ツール・Node.jsインストール
RUN dnf clean all && dnf makecache && \
    dnf install -y nodejs && \
    dnf clean all

# 作業ディレクトリ
WORKDIR /app

# コンテナ起動継続設定
CMD ["tail", "-f", "/dev/null"]