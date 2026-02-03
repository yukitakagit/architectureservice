-- Seed data for famous architecture buildings
insert into public.buildings (name_ja, name_en, architect_ja, architect_en, completion_year, completion_month, location_ja, location_en, country, latitude, longitude, building_type, architectural_style, description_ja, description_en, is_world_heritage) values
-- Japan
('東京国立博物館 法隆寺宝物館', 'Gallery of Horyuji Treasures', '谷口吉生', 'Yoshio Taniguchi', 1999, 7, '東京都台東区上野公園', 'Ueno Park, Taito, Tokyo', 'Japan', 35.7189, 139.7765, '博物館', 'モダニズム', '法隆寺から奉納された宝物を収蔵・展示する施設。谷口吉生による端正なモダニズム建築。', 'Museum housing treasures donated from Horyuji Temple. Elegant modernist architecture by Yoshio Taniguchi.', false),

('金沢21世紀美術館', '21st Century Museum of Contemporary Art, Kanazawa', 'SANAA（妹島和世+西沢立衛）', 'SANAA (Kazuyo Sejima + Ryue Nishizawa)', 2004, 10, '石川県金沢市広坂', 'Hirosaka, Kanazawa, Ishikawa', 'Japan', 36.5608, 136.6565, '美術館', 'コンテンポラリー', '円形のガラス張りの建物で、境界のない開放的な空間が特徴。プリツカー賞受賞建築家による代表作。', 'Circular glass building featuring boundary-free open spaces. A masterpiece by Pritzker Prize-winning architects.', false),

('安藤忠雄 光の教会', 'Church of the Light', '安藤忠雄', 'Tadao Ando', 1989, 6, '大阪府茨木市北春日丘', 'Kita-Kasugaoka, Ibaraki, Osaka', 'Japan', 34.8124, 135.5614, '教会', 'モダニズム/ブルータリズム', 'コンクリートの壁に十字架型の開口部を設け、光で十字架を表現した安藤忠雄の代表作。', 'Tadao Ando''s masterpiece featuring a cross-shaped opening in the concrete wall that expresses the cross through light.', false),

('表参道ヒルズ', 'Omotesando Hills', '安藤忠雄', 'Tadao Ando', 2006, 2, '東京都渋谷区神宮前', 'Jingumae, Shibuya, Tokyo', 'Japan', 35.6689, 139.7078, '商業施設', 'モダニズム', '表参道の傾斜に沿ったスロープ状の内部空間が特徴の複合商業施設。', 'Commercial complex featuring a sloped interior space following the gradient of Omotesando.', false),

('国立新美術館', 'The National Art Center, Tokyo', '黒川紀章', 'Kisho Kurokawa', 2007, 1, '東京都港区六本木', 'Roppongi, Minato, Tokyo', 'Japan', 35.6650, 139.7268, '美術館', 'メタボリズム/コンテンポラリー', '波打つガラスのファサードが特徴的な日本最大級の美術館。黒川紀章の遺作。', 'One of Japan''s largest art museums featuring an undulating glass facade. The final work of Kisho Kurokawa.', false),

('東京都庁舎', 'Tokyo Metropolitan Government Building', '丹下健三', 'Kenzo Tange', 1991, 4, '東京都新宿区西新宿', 'Nishi-Shinjuku, Shinjuku, Tokyo', 'Japan', 35.6896, 139.6917, '庁舎', 'ポストモダン', '高さ243mの超高層ビル。ゴシック大聖堂をイメージした設計。', 'A 243m skyscraper designed with a Gothic cathedral motif.', false),

('せんだいメディアテーク', 'Sendai Mediatheque', '伊東豊雄', 'Toyo Ito', 2001, 1, '宮城県仙台市青葉区春日町', 'Kasugamachi, Aoba, Sendai, Miyagi', 'Japan', 38.2665, 140.8720, '図書館/メディア施設', 'コンテンポラリー', '13本のチューブ状の柱が特徴的な透明感のある建築。伊東豊雄の代表作。', 'Transparent architecture featuring 13 tube-shaped columns. A masterpiece by Toyo Ito.', false),

('豊島美術館', 'Teshima Art Museum', '西沢立衛', 'Ryue Nishizawa', 2010, 10, '香川県小豆郡土庄町', 'Tonosho, Shozu, Kagawa', 'Japan', 34.4956, 134.0891, '美術館', 'コンテンポラリー', '水滴のような有機的な形状のコンクリートシェル構造。内藤礼の作品を恒久展示。', 'Organic water-drop shaped concrete shell structure. Permanently displays works by Rei Naito.', false),

('根津美術館', 'Nezu Museum', '隈研吾', 'Kengo Kuma', 2009, 10, '東京都港区南青山', 'Minami-Aoyama, Minato, Tokyo', 'Japan', 35.6619, 139.7165, '美術館', 'コンテンポラリー/和モダン', '竹のスクリーンと深い軒が特徴的な和モダン建築。広大な日本庭園を有する。', 'Japanese modern architecture featuring bamboo screens and deep eaves. Has an extensive Japanese garden.', false),

('直島 地中美術館', 'Chichu Art Museum', '安藤忠雄', 'Tadao Ando', 2004, 7, '香川県香川郡直島町', 'Naoshima, Kagawa', 'Japan', 34.4547, 133.9958, '美術館', 'モダニズム', '地中に埋設された美術館。自然光のみで作品を鑑賞する独特の空間。', 'Underground museum where artworks are viewed using only natural light.', false),

('姫路城', 'Himeji Castle', '池田輝政（改修）', 'Terumasa Ikeda (renovation)', 1609, 1, '兵庫県姫路市本町', 'Honmachi, Himeji, Hyogo', 'Japan', 34.8394, 134.6939, '城郭', '日本伝統建築', '白鷺城とも呼ばれる国宝・世界遺産の名城。日本の城郭建築の最高傑作。', 'Also called White Heron Castle, a National Treasure and World Heritage site. The finest example of Japanese castle architecture.', true),

('厳島神社', 'Itsukushima Shrine', '平清盛（再建）', 'Taira no Kiyomori (reconstruction)', 1168, 1, '広島県廿日市市宮島町', 'Miyajima, Hatsukaichi, Hiroshima', 'Japan', 34.2963, 132.3199, '神社', '日本伝統建築/寝殿造', '海上に浮かぶように建てられた神社。日本三景の一つ。', 'Shrine built to appear floating on the sea. One of the Three Views of Japan.', true),

-- International
('サグラダ・ファミリア', 'Sagrada Familia', 'アントニ・ガウディ', 'Antoni Gaudi', 2026, 1, 'バルセロナ、スペイン', 'Barcelona, Spain', 'Spain', 41.4036, 2.1744, '教会', 'モデルニスモ', 'ガウディの未完の傑作。1882年着工、2026年完成予定の大聖堂。', 'Gaudi''s unfinished masterpiece. Construction started in 1882, expected completion in 2026.', true),

('グッゲンハイム美術館（ビルバオ）', 'Guggenheim Museum Bilbao', 'フランク・ゲーリー', 'Frank Gehry', 1997, 10, 'ビルバオ、スペイン', 'Bilbao, Spain', 'Spain', 43.2686, -2.9340, '美術館', 'デコンストラクティビズム', 'チタンパネルで覆われた彫刻的な外観が特徴。都市再生の象徴的建築。', 'Features sculptural exterior covered in titanium panels. Iconic architecture symbolizing urban regeneration.', false),

('シドニー・オペラハウス', 'Sydney Opera House', 'ヨーン・ウツソン', 'Jorn Utzon', 1973, 10, 'シドニー、オーストラリア', 'Sydney, Australia', 'Australia', -33.8568, 151.2153, '劇場', 'エクスプレッショニズム', '帆を模した白いシェル屋根が特徴的な20世紀を代表する建築。', '20th century iconic architecture featuring white shell roofs resembling sails.', true),

('落水荘', 'Fallingwater', 'フランク・ロイド・ライト', 'Frank Lloyd Wright', 1939, 1, 'ペンシルベニア州、アメリカ', 'Pennsylvania, USA', 'USA', 39.9064, -79.4680, '住宅', 'オーガニック建築', '滝の上に建てられた住宅。有機的建築の代表作。', 'House built over a waterfall. A masterpiece of organic architecture.', true),

('ファンズワース邸', 'Farnsworth House', 'ミース・ファン・デル・ローエ', 'Ludwig Mies van der Rohe', 1951, 1, 'イリノイ州、アメリカ', 'Illinois, USA', 'USA', 41.6371, -88.5329, '住宅', 'インターナショナルスタイル', '鉄とガラスによるミニマルな週末住宅。モダニズム建築の傑作。', 'Minimal weekend house of steel and glass. A masterpiece of modernist architecture.', false),

('バルセロナ・パビリオン', 'Barcelona Pavilion', 'ミース・ファン・デル・ローエ', 'Ludwig Mies van der Rohe', 1929, 5, 'バルセロナ、スペイン', 'Barcelona, Spain', 'Spain', 41.3705, 2.1500, '展示施設', 'インターナショナルスタイル', '1929年バルセロナ万博のドイツ館として建設。Less is Moreを体現。', 'Built as the German Pavilion for the 1929 Barcelona Exposition. Embodies "Less is More".', false),

('サヴォア邸', 'Villa Savoye', 'ル・コルビュジエ', 'Le Corbusier', 1931, 1, 'ポワシー、フランス', 'Poissy, France', 'France', 48.9243, 2.0284, '住宅', 'インターナショナルスタイル', '近代建築の五原則を体現した住宅。20世紀建築の原点。', 'House embodying the Five Points of Architecture. The origin of 20th century architecture.', true),

('ロンシャン礼拝堂', 'Ronchamp Chapel', 'ル・コルビュジエ', 'Le Corbusier', 1955, 6, 'ロンシャン、フランス', 'Ronchamp, France', 'France', 47.7044, 6.6219, '教会', '後期モダニズム', '有機的な曲線の屋根が特徴的な巡礼教会。ル・コルビュジエ後期の代表作。', 'Pilgrimage church featuring organic curved roof. A masterpiece of Le Corbusier''s later period.', true),

('ポンピドゥー・センター', 'Centre Pompidou', 'レンゾ・ピアノ、リチャード・ロジャース', 'Renzo Piano, Richard Rogers', 1977, 1, 'パリ、フランス', 'Paris, France', 'France', 48.8607, 2.3524, '文化施設', 'ハイテク建築', '配管や構造を外部に露出させた革新的なデザイン。', 'Innovative design with pipes and structure exposed on the exterior.', false),

('ユニテ・ダビタシオン', 'Unite d''Habitation', 'ル・コルビュジエ', 'Le Corbusier', 1952, 10, 'マルセイユ、フランス', 'Marseille, France', 'France', 43.2611, 5.3966, '集合住宅', 'ブルータリズム', '337戸を収容する巨大集合住宅。「輝く都市」構想の具現化。', 'Massive housing complex with 337 units. Realization of the "Radiant City" concept.', true),

('TWA Flight Center', 'TWA Flight Center', 'エーロ・サーリネン', 'Eero Saarinen', 1962, 5, 'ニューヨーク、アメリカ', 'New York, USA', 'USA', 40.6442, -73.7856, '空港ターミナル', 'ネオ・フューチュリズム', '鳥が翼を広げたような有機的な形状のターミナル。', 'Terminal with organic shape resembling a bird spreading its wings.', false),

('ルーヴル・アブダビ', 'Louvre Abu Dhabi', 'ジャン・ヌーヴェル', 'Jean Nouvel', 2017, 11, 'アブダビ、UAE', 'Abu Dhabi, UAE', 'UAE', 24.5336, 54.3984, '美術館', 'コンテンポラリー', '「光の雨」を生み出すドーム屋根が特徴的な海上美術館。', 'Maritime museum featuring a dome roof that creates "rain of light".', false),

('CCTV本社ビル', 'CCTV Headquarters', 'レム・コールハース/OMA', 'Rem Koolhaas/OMA', 2012, 5, '北京、中国', 'Beijing, China', 'China', 39.9149, 116.4590, '放送局', 'デコンストラクティビズム', 'ループ状の革新的な構造を持つ超高層ビル。', 'Skyscraper with innovative loop-shaped structure.', false);
