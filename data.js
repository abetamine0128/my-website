// ディズニーパークガイド データ
// フードは東京ディズニーリゾート公式サイトの「定番メニュー」「ディズニー・クリスマス スペシャルメニュー」
// ページから取得した実際のメニュー名・価格・販売店舗です（取得日: 2026-12-08）。
// 出典:
//   ランド定番   https://www.tokyodisneyresort.jp/tdl/food/detail/15193845241/
//   シー定番     https://www.tokyodisneyresort.jp/tds/food/detail/16613058751/
//   ランドXmas   https://www.tokyodisneyresort.jp/tdl/food/detail/17881570281/
// レストラン／アトラクション／ショーは目安情報です。当日は公式アプリでご確認ください。
// img に画像URLを入れるとカードに写真が表示されます（空の場合はイラスト表示）。

const PARK_DATA = {
  tdl: {
    foods: [
      { id: "tdl-f1", name: "リトルグリーンまん", price: 550, shop: "ソフトランディング／パン・ギャラクティック・ピザ・ポート／プラズマ・レイズ・ダイナー", area: "", cat: "sweet", img: "https://media1.tokyodisneyresort.jp/food_menu/image/1779_1.39_1_16f80j7O.jpg", note: "1カップ（3個入り）" },
      { id: "tdl-f2", name: "ミッキーチュロス（シナモン）", price: 500, shop: "トゥモローランド・テラス", area: "", cat: "sweet", img: "https://media1.tokyodisneyresort.jp/food_menu/image/4644_1.7_1_xX2oz75v.jpg", note: "1本" },
      { id: "tdl-f3", name: "クレームブリュレ風チュロス", price: 600, shop: "キャンプ・ウッドチャック・キッチン／グランマ・サラのキッチン", area: "", cat: "sweet", img: "https://media1.tokyodisneyresort.jp/food_menu/image/2516_1.42_1_PqZM1j0y.jpg", note: "1本" },
      { id: "tdl-f4", name: "マイクメロンパン（クリーム入り）", price: 500, shop: "スウィートハート・カフェ", area: "", cat: "sweet", img: "https://media1.tokyodisneyresort.jp/food_menu/image/4000_1.2_1_201TM7UW.jpg", note: "" },
      { id: "tdl-f5", name: "スモークターキーレッグ", price: 1200, shop: "キャンプ・ウッドチャック・キッチン／カウボーイ・クックハウス", area: "", cat: "snack", img: "https://media1.tokyodisneyresort.jp/food_menu/image/1350_1.15_1_0fkR0I1d.jpg", note: "単品。ウッドチャックではセット ¥1,740もあり" },
      { id: "tdl-f6", name: "テリヤキチキンレッグ", price: 800, shop: "スキッパーズ・ギャレー", area: "", cat: "snack", img: "https://media1.tokyodisneyresort.jp/food_menu/image/16_1.13_1_38QM9yZW.jpg", note: "" },
      { id: "tdl-f7", name: "ベーコンとパイナップルのピザ", price: 550, shop: "キャプテンフックス・ギャレー", area: "", cat: "snack", img: "https://media1.tokyodisneyresort.jp/food_menu/image/1948_1.11_1_090gE969.jpg", note: "単品。ソフトドリンクセット ¥830" },
      { id: "tdl-f8", name: "チキンとトマトのカルツォーネ", price: 800, shop: "パン・ギャラクティック・ピザ・ポート", area: "", cat: "snack", img: "https://media1.tokyodisneyresort.jp/food_menu/image/292_1.15_1_9p3L7010.jpg", note: "単品。ソフトドリンクセット ¥1,080" },
      { id: "tdl-f9", name: "ギョウザドッグ", price: 600, shop: "ボイラールーム・バイツ", area: "", cat: "snack", img: "https://media1.tokyodisneyresort.jp/food_menu/image/101_1.12_1_c41Pi8k8.jpg", note: "1個" },
      { id: "tdl-f10", name: "いなりソーセージドッグ", price: 600, shop: "プラザパビリオン・レストラン", area: "", cat: "snack", img: "https://media1.tokyodisneyresort.jp/food_menu/image/3740_1.15_1_T2eAmCZg.jpg", note: "2027年3月31日まで" },
      { id: "tdl-f11", name: "チキンナゲット", price: 400, shop: "リフレッシュメントコーナー／トゥモローランド・テラス", area: "", cat: "snack", img: "https://media1.tokyodisneyresort.jp/food_menu/image/378_1.7_1_7k40i6Xb.jpg", note: "" },
      { id: "tdl-f12", name: "骨付きソーセージ", price: 400, shop: "ザ・ガゼーボ", area: "", cat: "snack", img: "https://media1.tokyodisneyresort.jp/food_menu/image/392_1.28_1_4v0345nd.jpg", note: "1本" },
      { id: "tdl-f13", name: "ミッキーワッフル、ホイップとメイプルソース", price: 800, shop: "グレートアメリカン・ワッフルカンパニー", area: "", cat: "sweet", img: "https://media1.tokyodisneyresort.jp/food_menu/image/4491_1.0_1_091X40aD.jpg", note: "" },
      { id: "tdl-f14", name: "ミッキーワッフル バニラアイスクリーム付き", price: 1000, shop: "グレートアメリカン・ワッフルカンパニー", area: "", cat: "sweet", img: "https://media1.tokyodisneyresort.jp/food_menu/image/4939_1.0_1_74v9f1K9.jpg", note: "ホイップとメイプルソース" },
      { id: "tdl-f15", name: "ミッキーワッフル チョコレートアイス付き", price: 1000, shop: "グレートアメリカン・ワッフルカンパニー", area: "", cat: "sweet", img: "https://media1.tokyodisneyresort.jp/food_menu/image/4930_1.0_1_243fCv8T.jpg", note: "ホイップとメイプルソース" },
      { id: "tdl-f16", name: "スプリングロール（エッグ＆シュリンプ）", price: 380, shop: "ヒューイ・デューイ・ルーイのグッドタイム・カフェ／ミッキーのトレーラー", area: "", cat: "snack", img: "https://media1.tokyodisneyresort.jp/food_menu/image/1910_1.11_1_83392zMD.jpg", note: "" },
      { id: "tdl-f17", name: "ミッキーアイスバー（トロピカルフルーツ）", price: 400, shop: "フレッシュフルーツオアシス／アイスクリームワゴン", area: "", cat: "sweet", img: "https://media1.tokyodisneyresort.jp/food_menu/image/1186_1.40_1_Ee8DTy76.jpg", note: "" },
      { id: "tdl-x1", name: "スペシャルセット", price: 5500, shop: "イーストサイド・カフェ", area: "", cat: "set", img: "https://media1.tokyodisneyresort.jp/food_menu/image/4963_1.0_1_F51gOM2p.jpg", note: "クリスマス限定（〜12/25）" },
      { id: "tdl-x2", name: "スペシャルパスタセット", price: 3400, shop: "イーストサイド・カフェ", area: "", cat: "set", img: "https://media1.tokyodisneyresort.jp/food_menu/image/4962_1.0_1_7V9S0Q19.jpg", note: "クリスマス限定（〜12/25）" },
      { id: "tdl-x3", name: "パネットーネ、バニラマスカルポーネホイップとピスタチオ添え", price: 900, shop: "イーストサイド・カフェ", area: "", cat: "sweet", img: "https://media1.tokyodisneyresort.jp/food_menu/image/4974_1.0_1_v3Ym75k4.jpg", note: "クリスマス限定（〜12/25）" },
      { id: "tdl-x4", name: "ステーキプレート", price: 3780, shop: "センターストリート・コーヒーハウス", area: "", cat: "set", img: "https://media1.tokyodisneyresort.jp/food_menu/image/4960_1.0_1_cs0kgI39.jpg", note: "クリスマス限定（〜12/25）" },
      { id: "tdl-x5", name: "スペシャルデザートセット", price: 2280, shop: "センターストリート・コーヒーハウス", area: "", cat: "sweet", img: "https://media1.tokyodisneyresort.jp/food_menu/image/4961_1.0_1_0jaF338w.jpg", note: "クリスマス限定（〜12/25）。14:00〜17:00限定" },
      { id: "tdl-x6", name: "スペシャルコース", price: 9000, shop: "ブルーバイユー・レストラン", area: "", cat: "set", img: "https://media1.tokyodisneyresort.jp/food_menu/image/4952_1.0_1_gM92YU8R.jpg", note: "クリスマス限定（〜12/25）" },
      { id: "tdl-x7", name: "スパークリングドリンク（乳酸菌飲料＆アプリコット）", price: 1200, shop: "ブルーバイユー・レストラン", area: "", cat: "drink", img: "https://media1.tokyodisneyresort.jp/food_menu/image/4959_1.1_1_22E87969.jpg", note: "クリスマス限定（〜12/25）" },
      { id: "tdl-x8", name: "ホリデーパーティーバケット", price: 2800, shop: "キャンプ・ウッドチャック・キッチン", area: "", cat: "snack", img: "https://media1.tokyodisneyresort.jp/food_menu/image/5035_1.1_1_IL3y4rlO.jpg", note: "クリスマス限定（〜12/25）。スモークチキンレッグ、チキンテンダー、フライドポテト入り" },
      { id: "tdl-x9", name: "スペシャルサンデー（チョコレートソフトクリーム＆チュロス）", price: 900, shop: "アイスクリームコーン／ラケッティのラクーンサルーン", area: "", cat: "sweet", img: "https://media1.tokyodisneyresort.jp/food_menu/image/5015_1.1_1_3TIvIt4E.jpg", note: "クリスマス限定（〜12/25）" },
      { id: "tdl-x10", name: "チョコレートチュロス", price: 600, shop: "パークサイドワゴン ほか", area: "", cat: "sweet", img: "https://media1.tokyodisneyresort.jp/food_menu/image/5014_1.1_1_6Mf0Ri4q.jpg", note: "クリスマス限定（店舗により〜12/25または〜2027/3/31）。1本" },
      { id: "tdl-x11", name: "スペシャルチョコドーナツ", price: 600, shop: "フードワゴン（トゥモローランド側）ほか", area: "", cat: "sweet", img: "https://media1.tokyodisneyresort.jp/food_menu/image/5018_1.1_1_Y9aV6tF6.jpg", note: "クリスマス限定（〜12/25）" },
      { id: "tdl-x12", name: "チャンククッキー（シュトーレン風）", price: 700, shop: "フードブース（アドベンチャーランド側）", area: "", cat: "sweet", img: "https://media1.tokyodisneyresort.jp/food_menu/image/5028_1.2_1_CbIM6945.jpg", note: "クリスマス限定（〜12/25）" },
      { id: "tdl-x13", name: "シェパーズパイ", price: 900, shop: "フードブース（アドベンチャーランド側）", area: "", cat: "snack", img: "https://media1.tokyodisneyresort.jp/food_menu/image/5027_1.1_1_1a4K0143.jpg", note: "クリスマス限定（〜12/25）" },
      { id: "tdl-x14", name: "チーズクリームプレッツェル", price: 600, shop: "フードワゴン（アドベンチャーランド側）ほか", area: "", cat: "snack", img: "https://media1.tokyodisneyresort.jp/food_menu/image/5026_1.1_1_4YIn1a74.jpg", note: "クリスマス限定（〜12/25）" },
      { id: "tdl-x15", name: "ドーナツセット（ストロベリー、チョコ、チョコホイップ＆ストロベリー）", price: 700, shop: "フードブース（トゥモローランド側）", area: "", cat: "sweet", img: "https://media1.tokyodisneyresort.jp/food_menu/image/5029_1.1_1_635Y81MU.jpg", note: "クリスマス限定（〜12/25）" },
      { id: "tdl-x16", name: "あんコーヒー（あずき＆ホイップ）", price: 750, shop: "トゥモローランド・テラス", area: "", cat: "drink", img: "https://media1.tokyodisneyresort.jp/food_menu/image/5052_1.1_1_ZfuFJ1vn.jpg", note: "クリスマス限定（〜2027/3/31）" },
      { id: "tdl-x17", name: "アイスラズベリーカフェモカ", price: 880, shop: "カフェ・オーリンズ", area: "", cat: "drink", img: "https://media1.tokyodisneyresort.jp/food_menu/image/5017_1.1_1_9a4AW7mY.jpg", note: "クリスマス限定（〜12/25）" },
      { id: "tdl-x18", name: "スペシャルドリンク（苺ミルク）", price: 750, shop: "リフレッシュメントコーナー ほか", area: "", cat: "drink", img: "https://media1.tokyodisneyresort.jp/food_menu/image/4417_1.4_1_KC16l67r.jpg", note: "クリスマス限定（〜12/25）" },
      { id: "tdl-x19", name: "ホットゆず抹茶ドリンク", price: 750, shop: "ザ・ガゼーボ ほか", area: "", cat: "drink", img: "https://media1.tokyodisneyresort.jp/food_menu/image/5025_1.2_1_I3s2dmC6.jpg", note: "クリスマス限定（〜12/25）" }
    ],
    restaurants: [
      { name: "クイーン・オブ・ハートのバンケットホール", area: "ファンタジーランド", genre: "洋食", budget: "¥1,200〜¥2,600", ps: false, mo: false, note: "『ふしぎの国のアリス』の世界観のレストラン" },
      { name: "ハングリーベア・レストラン", area: "ウエスタンランド", genre: "カレー", budget: "〜¥1,300", ps: false, mo: true, note: "回転が速く家族連れに人気" },
      { name: "プラズマ・レイズ・ダイナー", area: "トゥモローランド", genre: "洋食・ハンバーガー", budget: "¥1,000〜¥1,600", ps: false, mo: true, note: "座席数が多く休憩に便利" },
      { name: "れすとらん北齋", area: "ワールドバザール", genre: "和食", budget: "¥1,800〜¥3,200", ps: true, mo: false, note: "落ち着いた和食。プライオリティ・シーティング対象" },
      { name: "ブルーバイユー・レストラン", area: "アドベンチャーランド", genre: "コース料理", budget: "¥5,000〜", ps: true, mo: false, note: "カリブの海賊の乗り場が見える人気店。事前受付推奨" },
      { name: "グレートアメリカン・ワッフルカンパニー", area: "ワールドバザール", genre: "ワッフル", budget: "¥800〜¥1,200", ps: false, mo: true, note: "ミッキーワッフルの専門店" }
    ],
    attractionsOpen: [
      { name: "美女と野獣“魔法のものがたり”", area: "ファンタジーランド", note: "DPA対象になることが多い人気アトラクション" },
      { name: "ベイマックスのハッピーライド", area: "トゥモローランド", note: "音楽に合わせて振り回されるライド" },
      { name: "プーさんのハニーハント", area: "ファンタジーランド", note: "ハニーポットに乗るアトラクション" },
      { name: "モンスターズ・インク“ライド＆ゴーシーク！”", area: "トゥモローランド", note: "懐中電灯でモンスターを探す" },
      { name: "ビッグサンダー・マウンテン", area: "ウエスタンランド", note: "鉱山列車のジェットコースター" },
      { name: "スプラッシュ・マウンテン", area: "クリッターカントリー", note: "急流すべりの定番。水しぶき注意" },
      { name: "ホーンテッドマンション", area: "ファンタジーランド", note: "999人のゴーストが住む洋館" },
      { name: "カリブの海賊", area: "アドベンチャーランド", note: "ボートで巡る海賊の世界" },
      { name: "ジャングルクルーズ：ワイルドライフ・エクスペディション", area: "アドベンチャーランド", note: "船長ガイド付きのボートツアー" },
      { name: "ピーターパン空の旅", area: "ファンタジーランド", note: "空飛ぶ船でロンドンとネバーランドへ" }
    ],
    attractionsClosed: [
      { name: "スペース・マウンテン", area: "トゥモローランド", note: "新施設建設のためクローズ中（2027年オープン予定）" }
    ],
    shows: [
      { time: "13:00頃〜", name: "ディズニー・ハーモニー・イン・カラー", place: "パレードルート", note: "昼のパレード。公演時間は当日の案内で確認" },
      { time: "17:30頃〜", name: "東京ディズニーランド・エレクトリカルパレード・ドリームライツ", place: "パレードルート", note: "夜の光のパレード。冬期は早めの時間帯" },
      { time: "随時", name: "グリーティング／フリグリ", place: "パーク各所", note: "キャラクターの登場場所と時間は当日アプリで確認" }
    ]
  },

  tds: {
    foods: [
      { id: "tds-f1", name: "リトルグリーンまん", price: 550, shop: "ザンビーニ・ブラザーズ・リストランテ／ニューヨーク・デリ／ユカタン・ベースキャンプ・グリル", area: "", cat: "sweet", img: "https://media1.tokyodisneyresort.jp/food_menu/image/1779_1.39_1_16f80j7O.jpg", note: "1カップ（3個入り）" },
      { id: "tds-f2", name: "ミッキーチュロス（クッキー＆クリーム）", price: 650, shop: "ザンビーニ・ブラザーズ・リストランテ", area: "", cat: "sweet", img: "https://media1.tokyodisneyresort.jp/food_menu/image/4595_1.7_1_h8Q1z02L.jpg", note: "1本。2027年4月11日まで" },
      { id: "tds-f3", name: "ミッキーチュロス（シナモン）", price: 500, shop: "ハイタイド・トリート／ミゲルズ・エルドラド・キャンティーナ", area: "", cat: "sweet", img: "https://media1.tokyodisneyresort.jp/food_menu/image/4644_1.7_1_xX2oz75v.jpg", note: "1本" },
      { id: "tds-f4", name: "クレームブリュレ風チュロス", price: 600, shop: "ベイサイド・テイクアウト", area: "", cat: "sweet", img: "https://media1.tokyodisneyresort.jp/food_menu/image/2516_1.42_1_PqZM1j0y.jpg", note: "1本" },
      { id: "tds-f5", name: "デミグラス・チュロス（ポテト）", price: 500, shop: "リフレッシュメント・ステーション", area: "", cat: "snack", img: "https://media1.tokyodisneyresort.jp/food_menu/image/1334_1.12_1_8BG8x3oL.jpg", note: "1本" },
      { id: "tds-f6", name: "マイクメロンパン（クリーム入り）", price: 500, shop: "マンマ・ビスコッティーズ・ベーカリー", area: "", cat: "sweet", img: "https://media1.tokyodisneyresort.jp/food_menu/image/4000_1.2_1_201TM7UW.jpg", note: "" },
      { id: "tds-f7", name: "ギョウザドッグ", price: 600, shop: "ノーチラスギャレー", area: "", cat: "snack", img: "https://media1.tokyodisneyresort.jp/food_menu/image/101_1.12_1_c41Pi8k8.jpg", note: "1個" },
      { id: "tds-f8", name: "ユカタンソーセージドッグ", price: 600, shop: "エクスペディション・イート", area: "", cat: "snack", img: "https://media1.tokyodisneyresort.jp/food_menu/image/30_1.1_1_72bD41R2.jpg", note: "1本" },
      { id: "tds-f9", name: "スモークターキーレッグ", price: 1200, shop: "リフレスコス", area: "", cat: "snack", img: "https://media1.tokyodisneyresort.jp/food_menu/image/128_1.12_1_tdfhE3gp.jpg", note: "1個" },
      { id: "tds-f10", name: "ブラックペッパーてりやきチキンロール", price: 600, shop: "ウォーターサイドテラス", area: "", cat: "snack", img: "https://media1.tokyodisneyresort.jp/food_menu/image/98_1.27_1_j2h92gi9.jpg", note: "1個" },
      { id: "tds-f11", name: "ソーセージとミートソースのピザ", price: 950, shop: "セバスチャンのカリプソキッチン", area: "", cat: "snack", img: "https://media1.tokyodisneyresort.jp/food_menu/image/3954_1.3_1_yDdo602g.jpg", note: "単品。セット ¥1,490" },
      { id: "tds-f12", name: "骨付きソーセージ", price: 400, shop: "バーナクル・ビルズ／ユカタン・ベースキャンプ・グリル（テイクアウトカウンター）", area: "", cat: "snack", img: "https://media1.tokyodisneyresort.jp/food_menu/image/392_1.28_1_4v0345nd.jpg", note: "1本" },
      { id: "tds-f13", name: "チキンナゲット", price: 400, shop: "ケープコッド・クックオフ", area: "", cat: "snack", img: "https://media1.tokyodisneyresort.jp/food_menu/image/378_1.7_1_7k40i6Xb.jpg", note: "" },
      { id: "tds-f14", name: "スペシャルうきわまん（エビ＆さつまいも）", price: 900, shop: "シーサイドスナック", area: "ポートディスカバリー", cat: "snack", img: "https://media1.tokyodisneyresort.jp/food_menu/image/4597_1.2_1_Gc890h44.jpg", note: "25周年バージョン（2027年4月11日まで）。期間中、通常のうきわまんは販売休止" }
    ],
    restaurants: [
      { name: "カフェ・ポルトフィーノ", area: "メディテレーニアンハーバー", genre: "イタリアン", budget: "¥1,400〜¥2,200", ps: false, mo: true, note: "ハーバー沿いの開放的なレストラン" },
      { name: "マゼランズ", area: "メディテレーニアンハーバー", genre: "コース料理", budget: "¥6,000〜", ps: true, mo: false, note: "要塞の中の高級レストラン。事前受付推奨" },
      { name: "リストランテ・ディ・カナレット", area: "メディテレーニアンハーバー", genre: "イタリアン", budget: "¥2,000〜¥3,800", ps: true, mo: false, note: "運河沿いのピッツァが人気" },
      { name: "ヴォルケイニア・レストラン", area: "ミステリアスアイランド", genre: "中華", budget: "¥1,200〜¥2,000", ps: false, mo: true, note: "地底世界の食堂。回転が速い" },
      { name: "ユカタン・ベースキャンプ・グリル", area: "ロストリバーデルタ", genre: "グリル料理", budget: "¥1,100〜¥1,800", ps: false, mo: true, note: "発掘現場風のカウンターサービス" },
      { name: "ホライズンベイ・レストラン", area: "ポートディスカバリー", genre: "洋食", budget: "¥1,500〜¥2,400", ps: true, mo: false, note: "キャラクターダイニングの日程あり" }
    ],
    attractionsOpen: [
      { name: "アナとエルサのフローズンジャーニー", area: "ファンタジースプリングス", note: "『アナと雪の女王』のボートライド" },
      { name: "ピーターパンのネバーランドアドベンチャー", area: "ファンタジースプリングス", note: "3Dゴーグルで空の冒険" },
      { name: "ラプンツェルのランタンフェスティバル", area: "ファンタジースプリングス", note: "ランタンの灯りが美しいボートライド" },
      { name: "ソアリン：ファンタスティック・フライト", area: "メディテレーニアンハーバー", note: "世界を空から巡るフライトシミュレーター" },
      { name: "トイ・ストーリー・マニア！", area: "アメリカンウォーターフロント", note: "シューティングゲーム型アトラクション" },
      { name: "タワー・オブ・テラー", area: "アメリカンウォーターフロント", note: "フリーフォールのホラーライド" },
      { name: "センター・オブ・ジ・アース", area: "ミステリアスアイランド", note: "地底探検の高速ライド" },
      { name: "インディ・ジョーンズ・アドベンチャー：クリスタルスカルの魔宮", area: "ロストリバーデルタ", note: "ジープで遺跡を駆け抜ける" },
      { name: "海底2万マイル", area: "ミステリアスアイランド", note: "小型潜水艇の海底探検" },
      { name: "ニモ＆フレンズ・シーライダー", area: "ポートディスカバリー", note: "魚サイズになって海を冒険" }
    ],
    attractionsClosed: [],
    shows: [
      { time: "19:00頃〜", name: "ビリーヴ！〜シー・オブ・ドリームス〜", place: "メディテレーニアンハーバー", note: "夜の水上ショー。公演時間は当日の案内で確認" },
      { time: "日中複数回", name: "ドリームス・テイク・フライト", place: "ハンガーステージ", note: "飛行機工場が舞台のステージショー" },
      { time: "随時", name: "グリーティング／フリグリ", place: "パーク各所", note: "キャラクターの登場場所と時間は当日アプリで確認" }
    ]
  }
};
