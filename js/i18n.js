/* XUPICS PHOTOGRAPHY — i18n (zh / en) */
(function (global) {
  var STORAGE_KEY = 'xupics-lang';
  var CHOICE_KEY = 'xupics-lang-chosen';
  var SUPPORTED = { zh: 'zh-TW', en: 'en' };
  var DEFAULT_LANG = 'en';

  var dict = {
    zh: {
      'meta.title': '汐日攝影 | XUPICS PHOTOGRAPHY',
      'meta.description': '汐日攝影始於 2017 年，拍攝建築，也記錄人們離開後留下的痕跡。廢墟攝影作品集。',
      'nav.home': '首頁',
      'nav.about': '關於',
      'nav.portfolio': '作品集',
      'nav.contact': '聯絡',
      'nav.menu': '選單',
      'intro.tagline': '紀錄廢墟曾經的輝煌',
      'intro.p3brand': '廢墟紀錄 · URBAN RUINS',
      'intro.caption1a': '廢墟不是可怕的地方',
      'intro.caption1b': '而是人們遺忘的地方',
      'intro.caption2a': '廢墟曾經的輝煌故事',
      'intro.caption2b': '現在只能用鏡頭記錄',
      'intro.caption3a': '再也無人光顧的景點',
      'intro.caption3b': '沒有歡笑聲的樂園',
      'intro.caption4a': '人去樓空的餐廳',
      'intro.caption4b': '灰塵沉積的走廊',
      'hero.title': '<span>紀錄廢墟</span><em>曾經的輝煌</em>',
      'hero.desc': '汐日攝影始於 2017 年，拍攝建築，也記錄人們離開後留下的痕跡。',
      'hero.cta': '探索作品',
      'about.title': '關於<br /><em>汐日攝影</em>',
      'about.p1': '2018 年的我，沒有探險的那個膽子，更別說踏進廢墟攝影，因為當時家人也不會同意。那時一直對廢墟抱持著好奇的心，直到 2022 年，我走到現場，看了那些早在網路上看了好幾年的廢墟——八仙樂園、翡翠灣……我對這些地方感到可惜，前身是那麼好玩、那麼美好的景點。我希望能在快門的瞬間，記錄這些廢墟曾經的輝煌。',
      'about.p2': '廢墟不是恐怖的東西。每一座廢墟都擁有著它自己的故事，曾經給人們美好回憶的地方，現在只能透過相機快門，紀錄最後的身影。',
      'about.stat1': '廢墟探索',
      'about.stat2': '攝影年資',
      'about.stat2unit': '年',
      'about.stat3': '展出作品',
      'portfolio.title': '作品<em>集</em>',
      'portfolio.desc': '每一次的快門，都是紀錄著廢墟曾經的輝煌',
      'filter.all': '全部',
      'filter.ruin': '廢墟',
      'filter.architecture': '建築',
      'filter.interior': '室內',
      'filter.detail': '細節',
      'portfolio.cat': '廢墟攝影',
      'portfolio.cta': '聯絡我們',
      'work.haiZhongTian': '海中天',
      'work.diZhongHai': '地中海俱樂部',
      'work.bali': '峇里島',
      'work.baXian': '八仙水上樂園',
      'work.greenBay': '太平洋翡翠灣海灣俱樂部',
      'work.diZhongHaiInterior': '地中海 · 室內',
      'work.haiZhongTianCorridor': '海中天 · 長廊',
      'work.haiZhongTianPool': '海中天 · 廢棄泳池',
      'work.diZhongHaiEnd': '地中海 · 長廊盡頭',
      'work.greenBayDome': '翡翠灣 · 穹頂',
      'work.greenBayAtrium': '翡翠灣 · 圓廳',
      'quote.text': '「廢墟不是終結，是時間誠實的告白——它比任何活著的建築，都更能說出曾經有人在這裡存在過。」',
      'quote.author': '— 汐日攝影',
      'contact.title': '聯絡<em>我們</em>',
      'contact.desc': '有任何合作、購買或探索計畫，歡迎與我們聯繫',
      'contact.email': '電子信箱',
      'contact.phone': '電話',
      'footer.privacy': '隱私政策',
      'footer.nav': '導覽',
      'footer.group': '集團',
      'footer.contact': '聯絡',
      'footer.policy': '政策',
      'footer.home': '首頁',
      'footer.about': '關於',
      'footer.portfolio': '作品集',
      'footer.contactUs': '聯絡我們',
      'footer.company': '汐日設計股份有限公司',
      'footer.groupLink': '汐日設計集團',
      'footer.aboutUs': '關於我們',
      'footer.cookies': 'Cookie 政策',
      'footer.userPolicy': '使用者政策',
      'footer.sitemap': '網站地圖',
      'lang.label': '繁體中文',
      'lang.zh': '繁體中文',
      'lang.en': 'English',
      'lang.pickerTitle': '選擇語言',
      'lang.pickerSub': 'Choose your preferred language',
      'lang.pickerClose': '關閉',
      'work.back': '返回作品集',
      'work.series': '廢墟攝影 · 系列',
      'work.storyLabel': '故事',
      'work.location': '地點',
      'work.type': '類型',
      'work.hai.metaTitle': '海中天 — 汐日攝影',
      'work.hai.series': '廢墟攝影 · 系列 01',
      'work.hai.subtitle': '淡水海中天餐廳 · 新北市',
      'work.hai.storyTitle': '不是遺棄，是租約到期',
      'work.hai.p1': '淡水河口邊，有一棟建築曾以「海中天」為名。那是一間餐廳，坐擁觀音山與淡水河的景致，全盛時期這裡人聲鼎沸，婚宴、家庭聚餐、情侶約會——所有人都來這裡，對著窗外的水面許願。',
      'work.hai.p2': '它的結束沒有戲劇性。不是一場大火，不是一夕倒閉，而是一紙再平常不過的公文——土地租約到期，地主收回，一切就這樣停在某一個普通的日子裡。餐廳的人拿走了能帶走的，剩下的，就留給時間處理。',
      'work.hai.p3': '我踏入這裡的那天，陽光從破損的窗縫斜斜射進，打在積了塵的地板上。椅子還整齊地排著，桌布已經泛黃，牆上的裝飾畫還掛在原位。沒有人刻意破壞什麼——這裡只是被合法地、安靜地放棄了。',
      'work.hai.p4': '某種程度上，這比廢棄更令人難受。不是無人問津，而是有人清清楚楚地知道，時間到了，就走。',
      'work.hai.closing': '有些地方的消失，不需要理由，只需要一個期限。而那個期限，往往比任何災難都更殘忍。',
      'work.hai.loc': '新北市淡水區',
      'work.hai.type': '廢棄餐廳 · 廢墟探索',
      'work.di.metaTitle': '地中海俱樂部 — 汐日攝影',
      'work.di.series': '廢墟攝影 · 系列 02',
      'work.di.subtitle': '地中海國際中心 · 新北市八里區',
      'work.di.storyTitle': '凝結的海岸藍調',
      'work.di.sub1': '消失的喧囂，殘存的希臘夢',
      'work.di.p1': '沿著八里海岸線行駛，這座藍白相間的圓頂建築在荒草中顯得格外突兀。曾經，這裡是無數新人許下誓言的地方，象徵著浪漫與繁華；如今，原本純淨的白色牆面已佈滿斑駁的鏽跡與水漬，那種「地中海式」的異國情調，在海風的侵蝕下，反而生出一種孤寂而壯麗的頹廢感。',
      'work.di.sub2': '空間與光影的對話',
      'work.di.p2': '踏入內部，原本挑高的宴會廳早已失去燈火，取而代之的是從破裂天窗灑落的自然光。這裡的魅力在於其建築的圓弧曲線與廢棄物之間的強烈對比——',
      'work.di.li1': '<span>旋轉樓梯</span>曾是新娘登場的動線，現在則是光影交織的幾何迷宮。',
      'work.di.li2': '<span>剝落的裝飾</span>散落在地上的石膏碎塊與殘破的吊燈，訴說著建築結構的生命週期。',
      'work.di.li3': '<span>海風的聲音</span>在空曠的廳堂內，遠處的海浪聲被建築結構放大，彷彿是這棟建築緩慢的呼吸。',
      'work.di.sub3': '美麗與哀愁的共生',
      'work.di.p3': '在鏡頭下，地中海國際中心展現出一種「崩壞的精緻」。我試著捕捉那些被植被緩慢吞噬的窗框，以及那些逐漸模糊的希臘風格浮雕。廢墟攝影不只是記錄毀滅，更多的是在觀察人造建築如何回歸自然。',
      'work.di.closing': '這座矗立在淡水河口的龐然大物，正以一種優雅的姿態老去。在它徹底消失之前，我用快門留下了這份凝結在鹹澀空氣中的藍調記憶。',
      'work.di.loc': '新北市八里區',
      'work.di.type': '廢棄宴會廳 · 廢墟探索',
      'work.bx.metaTitle': '八仙水上樂園 — 汐日攝影',
      'work.bx.series': '廢墟攝影 · 系列 03',
      'work.bx.subtitle': '新北市八里區 · 封閉逾十年',
      'work.bx.storyTitle': '夏天終結的地方',
      'work.bx.sub1': '停在 2015 年的滑水道',
      'work.bx.p1': '2015 年 6 月 27 日，一場派對的粉塵引發大規模塵爆，造成數百人傷亡。從那天起，八仙水上樂園的閘門再也沒有打開過。滑水道還在，水池還在，只是所有的笑聲都在那個夏夜永遠停住了。',
      'work.bx.sub2': '廢棄的遊樂設施',
      'work.bx.p2': '走進這片廢棄的樂園，巨大的滑水道在雜草中靜靜佇立，油漆一片片剝落，裸露出生鏽的骨架。那些曾經承載無數歡呼聲的造浪池，如今只剩積水與青苔。太陽傘架歪斜著，彷彿還在等待下一個夏天的旅客。',
      'work.bx.sub3': '記憶與傷痛的共存',
      'work.bx.p3': '這裡的廢墟與其他廢棄場所不同——它不是被時間緩慢遺忘的，而是在一個瞬間被迫靜止的。每一道鏽跡、每一株野草，都是那個夏夜留下的無聲印記。攝影在這裡不只是記錄，更是一種面對的方式。',
      'work.bx.closing': '有些地方的沉默，不是因為沒有故事，而是因為故事太重，無法開口。',
      'work.bx.loc': '新北市八里區',
      'work.bx.type': '廢棄樂園 · 廢墟探索',
      'work.bali.metaTitle': '峇里島 — 汐日攝影',
      'work.bali.series': '廢墟攝影 · 系列 05',
      'work.bali.subtitle': '北投仿峇里島風格溫泉會館 · 台北市北投區',
      'work.bali.storyTitle': '台灣的那一片南洋想像',
      'work.bali.sub1': '不在峇里島的峇里島',
      'work.bali.p1': '這裡不在峇里島。它座落在台北市北投區，是一家以峇里島為主題的溫泉會館。石雕的神像、熱帶植栽的庭院、開放式的泡湯池——業者費盡心思在台灣的山谷間，搭建出一片屬於南洋的想像。全盛時期，這裡是情侶約會、家庭旅遊、企業包場的熱門選擇。',
      'work.bali.sub2': '歇業之後',
      'work.bali.p2': '不知從哪一天起，鐵門拉下來了。也許是經營不易，也許是疫情的衝擊，也許只是時代的推移讓這種風格的會館慢慢失去客源。總之，這座費盡心思打造的「台灣峇里島」，就這樣靜靜歇業，留在那裡，讓時間慢慢接管。',
      'work.bali.sub3': '人工樂園的荒廢感',
      'work.bali.p3': '廢棄的南洋主題建築有一種特殊的蒼涼——那些刻意堆疊的異國情調，在荒廢之後反而顯得格外孤寂。牆上的彩繪褪色了，水池裡積了雨水，仿石材的裝飾開始剝落。它曾試著成為別的什麼，最終卻只能以最真實的樣貌，回應時間的問題。',
      'work.bali.closing': '所有仿造的樂園，終究會回到它本來的樣子。那個樣子，有時比原版更令人動容。',
      'work.bali.loc': '台北市北投區',
      'work.bali.type': '廢棄溫泉會館 · 廢墟探索',
      'work.gb.metaTitle': '太平洋翡翠灣海灣俱樂部 — 汐日攝影',
      'work.gb.series': '廢墟攝影 · 系列 06',
      'work.gb.subtitle': '海岸度假村圓廳 · 新北市萬里區',
      'work.gb.storyTitle': '面向太平洋的圓',
      'work.gb.sub1': '曾經的海岸舞台',
      'work.gb.p1': '萬里海岸線上，曾有太平洋翡翠灣海灣俱樂部——圓柱、鐵欄杆，以及像萬花筒般的藻井穹頂。賓客曾在那幾何圖案下聚會；光線穿過格子窗，打在如今已不復存在的光潔地板上。',
      'work.gb.sub2': '圓廳留下了什麼',
      'work.gb.p2': '如今中庭堆滿碎石、塗鴉與灰燼。階梯仍朝中心彎曲，每一層平台卻都被廢墟填滿。抬頭望去，黑金相間的天花圓盤幾乎完好——優雅的圖案懸在崩塌之上。',
      'work.gb.sub3': '用途結束後仍在的美',
      'work.gb.p3': '在這裡做廢墟攝影，重點不是恐懼，而是尺度：一座為歡慶而建的地方，在人群離開之後，仍保有它的形式之美。圓柱、穹頂與海光仍會自行構圖——只是觀眾已經走了。',
      'work.gb.closing': '有些建築早就不招待人了，卻還在招待光線。',
      'work.gb.loc': '新北市萬里區',
      'work.gb.type': '廢棄海岸會館 · 廢墟探索'
    },
    en: {
      'meta.title': 'XUPICS PHOTOGRAPHY | 汐日攝影',
      'meta.description': 'XUPICS Photography (汐日攝影) began in 2017, photographing architecture and the traces left after people depart.',
      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.portfolio': 'Portfolio',
      'nav.contact': 'Contact',
      'nav.menu': 'Menu',
      'intro.tagline': 'Documenting the former glory of ruins',
      'intro.p3brand': 'URBAN RUINS ARCHIVE',
      'intro.caption1a': 'Ruins are not frightening places',
      'intro.caption1b': 'They are places people forgot',
      'intro.caption2a': 'Stories of former glory',
      'intro.caption2b': 'Now only the lens can keep them',
      'intro.caption3a': 'Places no one visits anymore',
      'intro.caption3b': 'Parks without laughter',
      'intro.caption4a': 'Restaurants left empty',
      'intro.caption4b': 'Corridors layered with dust',
      'hero.title': '<span>Documenting ruins</span><em>and their former glory</em>',
      'hero.desc': 'XUPICS Photography began in 2017, photographing architecture and the traces left after people depart.',
      'hero.cta': 'Explore works',
      'about.title': 'About<br /><em>XUPICS</em>',
      'about.p1': 'In 2018 I did not yet have the courage to explore, let alone step into ruin photography—my family would not have agreed. I remained curious about abandoned places until 2022, when I finally stood at sites I had watched online for years: Formosa Fun Coast, Emerald Beach… I felt regret for what they once were—places of joy. I hoped each shutter click could record that former glory.',
      'about.p2': 'Ruins are not frightening. Every abandoned place holds its own story. Spaces that once held happy memories can now only be kept through the camera—their last remaining silhouette.',
      'about.stat1': 'Ruin sites',
      'about.stat2': 'Years shooting',
      'about.stat2unit': 'yrs',
      'about.stat3': 'Works shown',
      'portfolio.title': 'Port<em>folio</em>',
      'portfolio.desc': 'Every shutter click records the former glory of ruins',
      'filter.all': 'All',
      'filter.ruin': 'Ruins',
      'filter.architecture': 'Architecture',
      'filter.interior': 'Interior',
      'filter.detail': 'Detail',
      'portfolio.cat': 'Ruin photography',
      'portfolio.cta': 'Contact us',
      'work.haiZhongTian': 'Hai Zhong Tian',
      'work.diZhongHai': 'Mediterranean Club',
      'work.bali': 'Bali',
      'work.baXian': 'Formosa Fun Coast',
      'work.greenBay': 'Pacific Resort Green Bay Club',
      'work.diZhongHaiInterior': 'Mediterranean · Interior',
      'work.haiZhongTianCorridor': 'Hai Zhong Tian · Corridor',
      'work.haiZhongTianPool': 'Hai Zhong Tian · Abandoned pool',
      'work.diZhongHaiEnd': 'Mediterranean · Corridor end',
      'work.greenBayDome': 'Green Bay · Dome',
      'work.greenBayAtrium': 'Green Bay · Atrium',
      'quote.text': '“Ruins are not an ending, but time’s honest confession—more than any living building, they prove that people were once here.”',
      'quote.author': '— XUPICS Photography',
      'contact.title': 'Contact<em> us</em>',
      'contact.desc': 'For collaborations, purchases, or exploration plans, feel free to reach out',
      'contact.email': 'Email',
      'contact.phone': 'Phone',
      'footer.privacy': 'Privacy Policy',
      'footer.nav': 'Navigate',
      'footer.group': 'Group',
      'footer.contact': 'Contact',
      'footer.policy': 'Policies',
      'footer.home': 'Home',
      'footer.about': 'About',
      'footer.portfolio': 'Portfolio',
      'footer.contactUs': 'Contact us',
      'footer.company': 'XURIH Design Co., Ltd.',
      'footer.groupLink': 'XUPLUS Design Group',
      'footer.aboutUs': 'About us',
      'footer.cookies': 'Cookie Policy',
      'footer.userPolicy': 'Terms of Use',
      'footer.sitemap': 'Sitemap',
      'lang.label': 'English',
      'lang.zh': '繁體中文',
      'lang.en': 'English',
      'lang.pickerTitle': 'Language',
      'lang.pickerSub': '選擇你偏好的語言',
      'lang.pickerClose': 'Close',
      'work.back': 'Back to portfolio',
      'work.series': 'Ruin photography · Series',
      'work.storyLabel': 'The Story',
      'work.location': 'Location',
      'work.type': 'Type',
      'work.hai.metaTitle': 'Hai Zhong Tian — XUPICS',
      'work.hai.series': 'Ruin photography · Series 01',
      'work.hai.subtitle': 'Tamsui Hai Zhong Tian Restaurant · New Taipei',
      'work.hai.storyTitle': 'Not abandonment—a lease that ended',
      'work.hai.p1': 'By the Tamsui River mouth stood a building once called Hai Zhong Tian. It was a restaurant with views of Guanyin Mountain and the river. At its peak it was full of weddings, family meals, and dates—everyone came to wish upon the water outside the windows.',
      'work.hai.p2': 'Its ending was undramatic. Not a fire, not a sudden collapse—just an ordinary notice that the land lease had expired and the landlord reclaimed it. Staff took what they could; the rest was left to time.',
      'work.hai.p3': 'The day I entered, sunlight cut through broken window seams onto dusty floors. Chairs still stood in rows, tablecloths yellowed, wall art still hung. Nothing was vandalized—only legally, quietly given up.',
      'work.hai.p4': 'In a way that feels harder than decay. Not forgotten, but knowingly left when time was up.',
      'work.hai.closing': 'Some places vanish without needing a reason—only a deadline. And that deadline can be crueler than any disaster.',
      'work.hai.loc': 'Tamsui, New Taipei City',
      'work.hai.type': 'Abandoned restaurant · Ruin exploration',
      'work.di.metaTitle': 'Mediterranean Club — XUPICS',
      'work.di.series': 'Ruin photography · Series 02',
      'work.di.subtitle': 'Mediterranean International Center · Bali, New Taipei',
      'work.di.storyTitle': 'Frozen coastal blues',
      'work.di.sub1': 'Vanished noise, a remaining Greek dream',
      'work.di.p1': 'Along the Bali coastline, this blue-and-white domed building looks abrupt among the weeds. It once hosted countless vows—romance and spectacle. Now the white walls are stained with rust and water marks; the Mediterranean fantasy, worn by sea wind, becomes lonely and magnificent decay.',
      'work.di.sub2': 'A dialogue of space and light',
      'work.di.p2': 'Inside, the high banquet hall has lost its lights. Natural light falls through broken skylights. The pull is the clash between curved architecture and what was left behind—',
      'work.di.li1': '<span>Spiral stairs</span> once for a bride’s entrance, now a maze of geometry and light.',
      'work.di.li2': '<span>Fallen ornament</span>—plaster shards and broken chandeliers speak to a building’s life cycle.',
      'work.di.li3': '<span>Sea wind</span> amplifies distant waves in the empty hall, like the building’s slow breath.',
      'work.di.sub3': 'Beauty and sorrow together',
      'work.di.p3': 'Through the lens, the Mediterranean International Center shows a delicate collapse. I looked for frames slowly claimed by plants, and Greek reliefs fading into blur. Ruin photography is less about destruction than watching architecture return to nature.',
      'work.di.closing': 'This giant by the Tamsui River mouth is aging with a kind of elegance. Before it disappears, the shutter kept this blue memory suspended in salty air.',
      'work.di.loc': 'Bali District, New Taipei City',
      'work.di.type': 'Abandoned banquet hall · Ruin exploration',
      'work.bx.metaTitle': 'Formosa Fun Coast — XUPICS',
      'work.bx.series': 'Ruin photography · Series 03',
      'work.bx.subtitle': 'Bali, New Taipei · Closed for over a decade',
      'work.bx.storyTitle': 'Where summer ended',
      'work.bx.sub1': 'A water slide stopped in 2015',
      'work.bx.p1': 'On 27 June 2015, colored powder at a party ignited a massive dust explosion, injuring hundreds. From that day the gates never opened again. The slides and pools remain—but every laugh stopped that summer night.',
      'work.bx.sub2': 'Abandoned rides',
      'work.bx.p2': 'Inside the closed park, giant slides stand among weeds, paint peeling to rusted frames. Wave pools that once held cheers now hold stagnant water and moss. Umbrella frames lean as if still waiting for next summer’s guests.',
      'work.bx.sub3': 'Memory and pain together',
      'work.bx.p3': 'This ruin is different—it was not slowly forgotten, but forced still in an instant. Every rust mark and wild plant is a silent imprint of that night. Photography here is not only record, but a way of facing it.',
      'work.bx.closing': 'Some places stay silent not because they have no story, but because the story is too heavy to speak.',
      'work.bx.loc': 'Bali District, New Taipei City',
      'work.bx.type': 'Abandoned park · Ruin exploration',
      'work.bali.metaTitle': 'Bali — XUPICS',
      'work.bali.series': 'Ruin photography · Series 05',
      'work.bali.subtitle': 'Bali-themed hot spring resort · Beitou, Taipei',
      'work.bali.storyTitle': 'A Southeast Asian imagination in Taiwan',
      'work.bali.sub1': 'Bali that is not in Bali',
      'work.bali.p1': 'This is not in Bali. It sits in Beitou, Taipei—a hot-spring resort themed after Bali. Stone deities, tropical courtyards, open baths: operators built a Southeast Asian fantasy in a Taiwanese valley. At its peak it drew couples, families, and company bookings.',
      'work.bali.sub2': 'After closing',
      'work.bali.p2': 'One day the shutters came down. Hard times, the pandemic, or simply a style that lost its audience—this carefully built “Taiwan Bali” closed quietly and left time in charge.',
      'work.bali.sub3': 'The emptiness of a fabricated paradise',
      'work.bali.p3': 'Abandoned tropical theme buildings feel especially desolate. The stacked exotic details turn lonely after neglect. Murals fade, pools collect rain, faux-stone finishes peel. It tried to become something else, and can only answer time with what it truly is.',
      'work.bali.closing': 'Every imitation paradise returns to itself. Sometimes that self is more moving than the original.',
      'work.bali.loc': 'Beitou, Taipei City',
      'work.bali.type': 'Abandoned hot-spring resort · Ruin exploration',
      'work.gb.metaTitle': 'Pacific Resort Green Bay Club — XUPICS',
      'work.gb.series': 'Ruin photography · Series 06',
      'work.gb.subtitle': 'Coastal resort rotunda · Wanli, New Taipei',
      'work.gb.storyTitle': 'A circle facing the Pacific',
      'work.gb.sub1': 'Once a coastal stage',
      'work.gb.p1': 'Along the Wanli shoreline stood Pacific Resort Green Bay Club—a circular hall of columns, iron railings, and a coffered dome patterned like a kaleidoscope. Guests once gathered under that geometry; light poured through grid windows onto polished floors that no longer exist.',
      'work.gb.sub2': 'What remains of the rotunda',
      'work.gb.p2': 'Today the atrium holds rubble, graffiti, and ash. Staircases still curve toward the center, but debris fills every landing. Looking up, the black-and-gold ceiling disks remain almost intact—elegant patterns hanging over collapse.',
      'work.gb.sub3': 'Beauty that outlasts use',
      'work.gb.p3': 'Ruin photography here is less about fear than scale: how a place built for celebration keeps its formal beauty after the crowd leaves. Columns, dome, and sea light still compose themselves—only the audience has gone.',
      'work.gb.closing': 'Some buildings stop hosting people long before they stop hosting light.',
      'work.gb.loc': 'Wanli, New Taipei City',
      'work.gb.type': 'Abandoned coastal club · Ruin exploration'
    }
  };

  function normalize(lang) {
    if (!lang) return DEFAULT_LANG;
    lang = String(lang).toLowerCase();
    if (lang.indexOf('zh') === 0) return 'zh';
    if (lang.indexOf('en') === 0) return 'en';
    return DEFAULT_LANG;
  }

  function hasChosen() {
    try { return localStorage.getItem(CHOICE_KEY) === '1'; } catch (e) { return false; }
  }

  function markChosen() {
    try { localStorage.setItem(CHOICE_KEY, '1'); } catch (e) {}
  }

  function detectFromUrl() {
    try {
      var params = new URLSearchParams(window.location.search);
      if (params.get('lang')) return normalize(params.get('lang'));
    } catch (e) {}
    return null;
  }

  function detect() {
    var fromUrl = detectFromUrl();
    if (fromUrl) return fromUrl;
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return normalize(saved);
    } catch (e) {}
    return DEFAULT_LANG;
  }

  function t(key, lang) {
    lang = normalize(lang || global.XupicsI18n.lang);
    var table = dict[lang] || dict.en;
    if (Object.prototype.hasOwnProperty.call(table, key)) return table[key];
    if (dict.en[key] != null) return dict.en[key];
    if (dict.zh[key] != null) return dict.zh[key];
    return key;
  }

  function apply(lang, opts) {
    lang = normalize(lang);
    opts = opts || {};
    global.XupicsI18n.lang = lang;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    if (opts.chosen) markChosen();
    document.documentElement.lang = SUPPORTED[lang] || 'en';
    document.documentElement.setAttribute('data-lang', lang);

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (!key) return;
      el.textContent = t(key, lang);
    });

    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-html');
      if (!key) return;
      el.innerHTML = t(key, lang);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      if (!key) return;
      el.setAttribute('aria-label', t(key, lang));
    });

    document.querySelectorAll('[data-i18n-title]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-title');
      if (!key) return;
      document.title = t(key, lang);
    });

    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', t('meta.description', lang));
    }

    document.querySelectorAll('.lang-switch').forEach(function (root) {
      var label = root.querySelector('[data-lang-label]');
      if (label) label.textContent = t('lang.label', lang);
      root.querySelectorAll('[data-set-lang]').forEach(function (btn) {
        var code = btn.getAttribute('data-set-lang');
        btn.setAttribute('aria-pressed', code === lang ? 'true' : 'false');
        btn.classList.toggle('is-active', code === lang);
      });
    });

    document.dispatchEvent(new CustomEvent('xupics:langchange', { detail: { lang: lang } }));
  }

  function dismissPicker() {
    var el = document.getElementById('langPicker');
    if (!el) return;
    el.classList.remove('is-visible');
    window.setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 280);
  }

  function chooseLang(lang) {
    apply(lang, { chosen: true });
    dismissPicker();
  }

  function showPicker() {
    if (document.getElementById('langPicker')) return;
    var card = document.createElement('div');
    card.id = 'langPicker';
    card.className = 'lang-picker';
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-modal', 'false');
    card.setAttribute('aria-labelledby', 'langPickerTitle');
    card.innerHTML =
      '<div class="lang-picker-card">' +
        '<button type="button" class="lang-picker-close" aria-label="Close" data-lang-dismiss>&times;</button>' +
        '<p class="lang-picker-kicker">XUPICS</p>' +
        '<h2 id="langPickerTitle" class="lang-picker-title">Language</h2>' +
        '<p class="lang-picker-sub">選擇你偏好的語言</p>' +
        '<div class="lang-picker-actions">' +
          '<button type="button" class="lang-picker-btn is-primary" data-pick-lang="en">English</button>' +
          '<button type="button" class="lang-picker-btn" data-pick-lang="zh">繁體中文</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(card);

    card.querySelectorAll('[data-pick-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        chooseLang(btn.getAttribute('data-pick-lang'));
      });
    });
    var closeBtn = card.querySelector('[data-lang-dismiss]');
    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        chooseLang(global.XupicsI18n.lang || DEFAULT_LANG);
      });
    }

    requestAnimationFrame(function () {
      card.classList.add('is-visible');
    });
  }

  function maybeShowPicker() {
    if (hasChosen()) return;
    if (detectFromUrl()) {
      markChosen();
      return;
    }
    showPicker();
  }

  function bindSwitchers(root) {
    root = root || document;
    root.querySelectorAll('.lang-switch').forEach(function (wrap) {
      var toggle = wrap.querySelector('.lang-switch-toggle');
      var menu = wrap.querySelector('.lang-switch-menu');
      if (toggle && menu) {
        toggle.addEventListener('click', function (e) {
          e.stopPropagation();
          var open = wrap.classList.toggle('is-open');
          toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
      }
      wrap.querySelectorAll('[data-set-lang]').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
          e.preventDefault();
          apply(btn.getAttribute('data-set-lang'), { chosen: true });
          dismissPicker();
          wrap.classList.remove('is-open');
          if (toggle) toggle.setAttribute('aria-expanded', 'false');
        });
      });
    });
  }

  document.addEventListener('click', function () {
    document.querySelectorAll('.lang-switch.is-open').forEach(function (wrap) {
      wrap.classList.remove('is-open');
      var toggle = wrap.querySelector('.lang-switch-toggle');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
    });
  });

  global.XupicsI18n = {
    lang: detect(),
    dict: dict,
    t: t,
    apply: apply,
    bindSwitchers: bindSwitchers,
    detect: detect,
    hasChosen: hasChosen,
    showPicker: showPicker
  };

  document.addEventListener('DOMContentLoaded', function () {
    bindSwitchers(document);
    apply(global.XupicsI18n.lang);
    maybeShowPicker();
  });
})(window);
