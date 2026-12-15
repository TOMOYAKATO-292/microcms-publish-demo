# microcms-publish-demo

microCMSで公開したお知らせが、サイトにいつ反映されるかを確かめるデモです。トップ・お知らせ一覧・お知らせ詳細の3ページに、同じお知らせが表示されます。各ページの下に、そのページを作った時刻を出しています。

## 動かし方

microCMSに、エンドポイント `news`、テキストフィールド `title` を1つ持つリスト形式のAPIを作ります。`.env.example` を `.env` に写して値を入れます。

```bash
npm install
npm run build
npm start
```

## 公開の通知で作り直す

microCMSのWebhookで「カスタム通知」を選び、送り先を `https://<サイトのURL>/api/revalidate?mode=tag` にします。シークレットには `MICROCMS_WEBHOOK_SECRET` と同じ値を入れます。

| mode | 動き |
|---|---|
| `tag` | お知らせを使うページ（トップ・一覧・詳細）の保存内容をすぐ捨てる |
| `max` | 保存内容を古い扱いにする。次の1回は古い内容を返し、裏で作り直す |
| `path` | 変わったお知らせの詳細ページだけ作り直す |
