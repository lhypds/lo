import meta from "./meta.json";
import { useEffect, useState } from "react";

// Everything this page says, in the six languages the gcc³ apps speak.
// Kept inside the page folder so lo stays a self-contained thing.
const STRINGS = {
  en: {
    // The English title is the one a search result carries, so it is kept
    // where the rest of the page's search metadata lives.
    title: meta.seo.title,
    tagline: "Where you are, right now.",
    lede: "One permission is the whole setup. Turn location on and lo turns where you are into a dashboard: place, time, weather, map, local news, events and radio, warnings and trends, what this ground looked like then — plus the people and posts nearby. Keep the cards you want, resize them, and mark a spot when it matters.",
    open: "Open lo",
    source: "Source on GitHub",

    gateTitle: "Turn it on",
    gateLede: "Nothing here answers a question without a position, so the gate stands in for the whole dashboard rather than sitting inside it. One tap, and every card below the first line is a reading of the same fix.",
    demo: {
      gateHeading: "lo",
      gateBody: "lo starts from where you are. Turn on location and the time, the weather, what is happening nearby and the map all follow.",
      enable: "Turn on location",
      locating: "Locating",
      note: "A sample fix, in Kyoto. The clock is the real time there; the rest is a snapshot.",
      off: "Turn it off",
      here: {
        place: "Kyoto",
        detail: "Nakagyō Ward · Kyōto Prefecture",
        coords: "35.0116, 135.7681",
        meta: "±12 m · updated just now",
      },
      clock: {
        title: "Time",
        zone: "UTC+09:00",
        sunrise: "Sunrise",
        sunset: "Sunset",
        sunriseAt: "05:26",
        sunsetAt: "18:32",
      },
      weather: {
        title: "Weather",
        temp: "31°",
        condition: "Partly cloudy",
        feels: "Feels like",
        feelsAt: "35°",
        humidity: "Humidity",
        humidityAt: "68%",
        wind: "Wind",
        windAt: "8 km/h",
        high: "High",
        highAt: "34°",
        low: "Low",
        lowAt: "25°",
      },
      map: {
        title: "Map",
        you: "You are here",
        expand: "Full map",
      },
      // The newswire has nothing for every corner of the map, and when it has
      // nothing lo answers with what is around you instead — which is the state
      // shown here, places and their distances.
      nearby: {
        title: "News",
        kind: "Around you",
        source: "en.wikipedia.org",
        items: [
          { name: "Nishiki Market", distance: "400 m" },
          { name: "Rokkaku-dō", distance: "600 m" },
          { name: "Nijō Castle", distance: "1.6 km" },
        ],
      },
      mark: {
        button: "Mark this spot",
        saved: "Marked",
        undo: "Undo",
        hint: "Saved with a fresh fix. Name it later, if it wants a name.",
      },
    },

    readingsTitle: "What one fix turns into",
    readings: [
      {
        name: "Here",
        body: "A pair of coordinates becomes a name — the ward, the city, the region — with how sure the device is about it. Every card under it is a reading of this one line.",
      },
      {
        name: "Time",
        body: "The clock of the place you are in rather than the one your computer is set to, its offset from UTC, and the sunrise and sunset of the day you are standing in.",
      },
      {
        name: "Weather",
        body: "What is overhead now: the temperature, what it feels like, the humidity and the wind, and the high and low the day is heading for.",
      },
      {
        name: "News",
        body: "Headlines filed under the narrowest name your position has — the ward before the city, the city before the prefecture. Somewhere with no newswire of its own gets what is around it instead.",
      },
      {
        name: "Events",
        body: "What is on around the city during the next fortnight, found in the language you are reading lo in.",
      },
      {
        name: "Map",
        body: "The ground you are on, your fix on it, every spot you kept, and the posts people left nearby. Open it full screen when the rest of the page can wait.",
      },
      {
        name: "Warnings & trends",
        body: "Active local weather warnings where the country supports them, and the searches that are rising where you are. Cards that cannot be answered in a country are left out rather than shown empty.",
      },
      {
        name: "People & posts",
        body: "Who has lo open nearby, ordered by distance, and the words or photos people pinned to this ground. A post keeps the fix from when its writer started it.",
      },
      {
        name: "Food & cafés",
        body: "Where to eat and where the coffee is, off OpenStreetMap, nearest first with how far each one is. The two feeds here that stop at no border.",
      },
      {
        name: "Wikipedia",
        body: "The landmarks around you, with their pictures — a card of their own, and a layer of pins on the map you can open where each one stands.",
      },
      {
        name: "Then",
        body: "What this ground looked like when it was a different here: photographs taken around this spot at least twenty years ago, off Wikimedia Commons, oldest first — a year and a distance to each, and a pin on the map where the camera stood. Open one for the picture itself, and for the walk to the spot it was taken from, to see what stands there now.",
      },
      {
        name: "Radio",
        body: "The stations broadcasting around you, off radio-browser, nearest first — one at a time, the way a radio has one dial. Each stream is knocked on before it is offered, so a press gives sound rather than silence; while it plays, the sound draws itself on the tile, and a press on the drawing changes what it draws.",
      },
      {
        name: "Direction",
        body: "Which way the handset is pointing, as a figure and, on its other face, as a compass rose — with how high you are and how fast you are moving.",
      },
      {
        name: "Your layout",
        body: "Add or hide any card the place can feed, drag the tiles into your own order, and give a list more room. Some cards have a second face — turn the clock, the sky or the needle over. Signed in, the arrangement goes with you to the next device rather than staying in this browser.",
      },
    ],

    shotAlt: "The lo dashboard standing in San Francisco, twelve cards deep: place and coordinates, local time, the weather, a map, the button that marks a spot, who is nearby, and the cafés, food, Wikipedia entries, old photographs, news, events and radio around this spot",
    marksTitle: "One tap keeps a spot",
    marksBody: "The button does not save the position the page happened to be holding — it asks the device again and saves that answer, then leaves the undo where your thumb already is. A name comes later, from the list, if the spot turns out to want one.",
    marksList: [
      "A fresh fix on every tap, not the one already on screen",
      "Undo in place, for the tap that was a mistake",
      "Rename or delete from the list of what you kept",
      "How far each spot is from where you are standing now",
      "Send one to the map, and the map goes there",
      "Bring marks in from other apps — Takeout, GPX, KML — and take the whole account out as a ZIP",
    ],

    glassesTitle: "The same ground, on glasses",
    glassesBody: "lo also runs on Even Realities G2 smart glasses. The phone signs into the same account and supplies the fix; the lenses carry the dashboard as three pages — where you are standing, who is around you, what is being said — turned with a thumb on the temple.",
    glassesList: [
      "Press and hold to speak: the transcript comes back asking whether it is a mark, a post or a reply",
      "Open a café or a restaurant and a small map draws you, the door and the streets between — north-up, redrawn as you walk",
      "Three seconds on a message marks it read on both devices",
      "English, 日本語 and 中文 on the lenses too",
    ],

    glassesShotAlt: "One page of lo on the G2 lenses: a café's name, its distance and cuisine, its coordinates, and a small north-up map drawing the streets between you and its door — the ward and the city along the bottom",
    sourcesTitle: "Where the answers come from",
    sourcesLede: "Ten public feeds need no keys or accounts; only the map needs a token. Answers are cached against a rounded grid — about a kilometre for the place and the sky, about ten for the news — so a moving phone does not repeat the same question at every fix.",
    sources: [
      { name: "BigDataCloud", body: "The place name, its region, its country and its subdivision code" },
      { name: "Open-Meteo", body: "The weather now, the day's high and low, sunrise, sunset and the timezone" },
      { name: "Google News", body: "Local headlines, and what is on around here" },
      { name: "Google Trends", body: "The searches rising in this country now" },
      { name: "Wikipedia", body: "The landmarks around you — as a card, as pins on the map, and standing in for the newswire where there is none" },
      { name: "Wikidata", body: "The same article in the language you are reading in" },
      { name: "Wikimedia Commons", body: "Photographs of this ground taken twenty years ago or more, filed by where the camera stood" },
      { name: "Overpass (OSM)", body: "Where to eat and where the coffee is, anywhere the map is drawn" },
      { name: "radio-browser", body: "The stations broadcasting around you, each stream checked before it is offered" },
      { name: "Yahoo! 天気・災害", body: "Active Japanese weather warnings, down to the local area" },
      { name: "Mapbox", body: "The map — the only source here that wants a token" },
    ],

    quietTitle: "Quiet by default",
    quietBody: "An account is a name and a password, and nothing else — no email, so no reset link either; the name is asked for on its own screen first, so a mistyped one is answered before a password is given. Your live position is shared with the server while lo is open so nearby people can see distance and recency; weather, news and other public readings use rounded-grid caches. Marks and posts are only created when you choose to leave one.",
    quietList: [
      "A name and a password, and nothing else, to sign in",
      "The last fix stays in the browser, so a reload has a map before the device answers",
      "Turn location off from the account page and the app lets it go",
      "English, 日本語, 中文, Français, Español and Deutsch throughout",
    ],
  },

  zh: {
    title: "lo — 你此刻在哪：地名、时间、天气、新闻与地图",
    tagline: "你此刻在哪里。",
    lede: "一次授权，就是全部的设置。打开定位，lo 会把你所在的地方变成一块仪表盘：地名、时间、天气、地图、本地新闻、活动与电台、预警与趋势、这片地从前的样子，还有附近的人和帖子。留下想看的卡片，调整大小；重要的地点，顺手标记下来。",
    open: "打开 lo",
    source: "在 GitHub 查看源码",

    gateTitle: "先打开它",
    gateLede: "没有位置，这里的任何一张卡片都答不出话来，所以入口不是仪表盘里的一格，而是替整个仪表盘站在门口。点一下，第一行之下的每张卡片，都是对同一个坐标的一次读取。",
    demo: {
      gateHeading: "lo",
      gateBody: "lo 从你所在的位置开始。打开定位，时间、天气、附近正在发生的事和地图都会跟上来。",
      enable: "打开定位",
      locating: "定位中",
      note: "一个示例坐标，在京都。时钟是那里真实的时间，其余是一张快照。",
      off: "关掉它",
      here: {
        place: "京都",
        detail: "中京区 · 京都府",
        coords: "35.0116, 135.7681",
        meta: "±12 m · 刚刚更新",
      },
      clock: {
        title: "时间",
        zone: "UTC+09:00",
        sunrise: "日出",
        sunset: "日落",
        sunriseAt: "05:26",
        sunsetAt: "18:32",
      },
      weather: {
        title: "天气",
        temp: "31°",
        condition: "多云转晴",
        feels: "体感",
        feelsAt: "35°",
        humidity: "湿度",
        humidityAt: "68%",
        wind: "风",
        windAt: "8 km/h",
        high: "最高",
        highAt: "34°",
        low: "最低",
        lowAt: "25°",
      },
      map: {
        title: "地图",
        you: "你在这里",
        expand: "全屏地图",
      },
      nearby: {
        title: "新闻",
        kind: "你的周围",
        source: "zh.wikipedia.org",
        items: [
          { name: "锦市场", distance: "400 m" },
          { name: "六角堂", distance: "600 m" },
          { name: "二条城", distance: "1.6 km" },
        ],
      },
      mark: {
        button: "标记这个地点",
        saved: "已标记",
        undo: "撤销",
        hint: "用一个新取的坐标保存。名字可以以后再起 —— 如果它要一个名字的话。",
      },
    },

    readingsTitle: "一个坐标能变成什么",
    readings: [
      {
        name: "此处",
        body: "一对坐标变成一个名字 —— 区、市、地区 —— 以及设备对它有几分把握。它下面的每张卡片，都是对这一行的一次读取。",
      },
      {
        name: "时间",
        body: "你所在这个地方走的钟，而不是你电脑设定的那个；它与 UTC 的时差，以及你正站着的这一天的日出与日落。",
      },
      {
        name: "天气",
        body: "此刻头顶上的东西：气温、体感、湿度和风，以及这一天正在走向的最高与最低。",
      },
      {
        name: "新闻",
        body: "按你的位置最窄的那个名字去找的头条 —— 先区，再市，再府县。本地没有自己的新闻源的地方，换成它周围有什么。",
      },
      {
        name: "活动",
        body: "接下来两周，这座城市附近有什么在办；搜索会跟随你阅读 lo 时使用的语言。",
      },
      {
        name: "地图",
        body: "你脚下的这片地、落在上面的当前坐标、留下的每个标记，以及附近的人贴下的帖子。别的都可以等的时候，把它全屏打开。",
      },
      {
        name: "预警与趋势",
        body: "所在国家支持时显示正在生效的本地天气预警，以及此刻当地正在上升的搜索词。一个国家答不了的卡片会直接省去，而不是留个空框。",
      },
      {
        name: "附近的人与帖子",
        body: "谁正开着 lo，按距离排列；以及人们留在这块地上的文字或照片。帖子使用的是作者开始写它时的坐标。",
      },
      {
        name: "吃饭与咖啡",
        body: "哪里能吃饭、哪里有咖啡，来自 OpenStreetMap，最近的排在最前，各自标着距离。这里唯二不受国界限制的两路数据。",
      },
      {
        name: "Wikipedia",
        body: "你周围的地标，连同它们的照片 —— 自己占一张卡，也是地图上的一层图钉，走到哪儿都能就地打开。",
      },
      {
        name: "旧影",
        body: "这片地还是另一个「此处」时的样子：至少二十年前在这附近拍下的照片，来自 Wikimedia Commons，最旧的排在最前 —— 每张标着年份和距离，相机当年站的位置也钉在地图上。点开是照片本身，以及走到拍摄点的路线，去看看那里如今立着什么。",
      },
      {
        name: "电台",
        body: "你周围正在播出的电台，来自 radio-browser，最近的排在最前 —— 一次只放一个，就像收音机只有一个旋钮。每路流在放上卡片之前都先敲过门，所以按下去出来的是声音而不是沉默；播放时声音会在卡片上把自己画出来，按一下这幅画就换一种画法。",
      },
      {
        name: "方向",
        body: "手机正指着哪边，一个数字，翻过来是一面罗盘 —— 还有你现在的海拔，和你移动得有多快。",
      },
      {
        name: "你的布局",
        body: "显示或隐藏这个地方能提供的任意卡片，把方块拖成你自己的顺序，再给列表更多空间。有些卡片有背面 —— 时钟、天空和指针都能翻过来。登录之后，这套安排会跟着你去下一台设备，而不是留在这个浏览器里。",
      },
    ],

    shotAlt: "站在旧金山的 lo 仪表盘，一共十二张卡片：地名与坐标、当地时间、天气、地图、标记地点的按钮、附近的人，以及这个位置周边的咖啡馆、吃饭的地方、维基百科条目、旧照片、新闻、活动和电台",
    marksTitle: "点一下，留住一个地点",
    marksBody: "按钮保存的不是页面手里正拿着的那个位置 —— 它会再问一次设备，把这次的答案存下来，然后把撤销留在你拇指已经在的地方。名字是之后的事，从列表里加 —— 如果这个地点后来确实想要一个名字。",
    marksList: [
      "每次点击都取一个新的坐标，而不是屏幕上那个",
      "原地撤销，留给点错的那一下",
      "在留下的列表里改名或删除",
      "每个地点离你现在站的地方有多远",
      "把某一个送到地图上，地图就过去",
      "从别的应用把标记搬进来 —— Takeout、GPX、KML —— 也能把整个账号打包成 ZIP 带走",
    ],

    glassesTitle: "同一块地，戴在眼镜上",
    glassesBody: "lo 也运行在 Even Realities G2 智能眼镜上。手机登录同一个账号并提供坐标；镜片上的仪表盘是三页 —— 你站在哪里、你周围有谁、大家在说什么 —— 拇指在镜腿上一转就翻页。",
    glassesList: [
      "按住说话：转写回来时会问一句，这是个标记、一条帖子，还是一句回复",
      "打开一家咖啡馆或餐馆，一小张地图画出你、门口，和中间的街道 —— 正北朝上，边走边重画",
      "在一条消息上停三秒，两台设备上都算读过了",
      "镜片上同样是 English、日本語、中文",
    ],

    glassesShotAlt: "G2 镜片上 lo 的一页：一家咖啡馆的名字、距离与菜系、它的坐标，以及一小张正北朝上的地图，画出你和它门口之间的街道 —— 底部是所在的区与城市",
    sourcesTitle: "答案从哪里来",
    sourcesLede: "十个公共数据源都不需要密钥或账号；只有地图需要 token。答案按取整后的网格缓存 —— 地名与天空约一公里，新闻约十公里 —— 所以手机移动时，不会在每次定位后重复问同一个问题。",
    sources: [
      { name: "BigDataCloud", body: "地名、所属地区、国家，以及行政区划代码" },
      { name: "Open-Meteo", body: "当前天气、当日最高与最低、日出、日落，以及时区" },
      { name: "Google News", body: "本地头条，以及这附近有什么在办" },
      { name: "Google Trends", body: "此刻这个国家正在上升的搜索词" },
      { name: "Wikipedia", body: "你周围的地标 —— 是一张卡，是地图上的图钉，也在没有本地新闻源时顶上" },
      { name: "Wikidata", body: "同一篇条目，换成你正在阅读的语言" },
      { name: "Wikimedia Commons", body: "二十年以上前在这片地上拍下的照片，按相机所站的位置归档" },
      { name: "Overpass (OSM)", body: "哪里能吃饭、哪里有咖啡 —— 地图画到哪儿，它答到哪儿" },
      { name: "radio-browser", body: "你周围正在播出的电台，每路流在放上卡片前都先试过" },
      { name: "Yahoo! 天气・灾害", body: "日本正在生效的天气预警，细到当地范围" },
      { name: "Mapbox", body: "地图 —— 这里唯一需要 token 的数据源" },
    ],

    quietTitle: "默认安静",
    quietBody: "账号就是一个名字加一个密码，别的什么都没有 —— 不要邮箱，自然也没有重置链接；名字先在自己的屏幕上问，打错了会在输密码之前就得到回答。lo 打开时，实时位置会发给服务器，让附近的人看到距离与更新时间；天气、新闻等公共信息使用取整网格缓存。只有当你主动留下标记或帖子时，它们才会被创建。",
    quietList: [
      "一个名字加一个密码，别的什么都不用，就能进来",
      "最后一次定位留在浏览器里，所以刷新之后，地图不必等设备先开口",
      "在账号页把定位关掉，应用就把它放开",
      "全程支持 English、日本語、中文、Français、Español、Deutsch",
    ],
  },

  ja: {
    title: "lo — いま、どこにいるか：地名・時刻・天気・ニュース・地図",
    tagline: "いま、あなたがいる場所。",
    lede: "許可はひとつ、それで設定は終わりです。位置情報をオンにすると、lo はいまいる場所をダッシュボードに変えます。地名、時刻、天気、地図、地域のニュースとイベントとラジオ、警報とトレンド、この地面の昔の姿、そして近くの人と投稿。必要なカードだけを残して大きさを変え、大切な場所には印を。",
    open: "lo を開く",
    source: "GitHub のソース",

    gateTitle: "まず、オンにする",
    gateLede: "位置がなければ、ここのどのカードも問いに答えられません。だからゲートはダッシュボードの中の一枠ではなく、ダッシュボードそのものの代わりに立っています。ひと押しすれば、最初の一行の下にあるカードはすべて、同じ測位のべつの読み方になります。",
    demo: {
      gateHeading: "lo",
      gateBody: "lo はあなたのいる場所から始まります。位置情報をオンにすれば、時刻も、天気も、近くで起きていることも、地図も、あとから付いてきます。",
      enable: "位置情報をオンにする",
      locating: "測位中",
      note: "京都のサンプル測位です。時計はそこの本当の時刻、ほかはスナップショット。",
      off: "オフにする",
      here: {
        place: "京都",
        detail: "中京区 · 京都府",
        coords: "35.0116, 135.7681",
        meta: "±12 m · たった今更新",
      },
      clock: {
        title: "時刻",
        zone: "UTC+09:00",
        sunrise: "日の出",
        sunset: "日の入り",
        sunriseAt: "05:26",
        sunsetAt: "18:32",
      },
      weather: {
        title: "天気",
        temp: "31°",
        condition: "晴れ時々くもり",
        feels: "体感",
        feelsAt: "35°",
        humidity: "湿度",
        humidityAt: "68%",
        wind: "風",
        windAt: "8 km/h",
        high: "最高",
        highAt: "34°",
        low: "最低",
        lowAt: "25°",
      },
      map: {
        title: "地図",
        you: "現在地",
        expand: "全画面の地図",
      },
      nearby: {
        title: "ニュース",
        kind: "まわりにあるもの",
        source: "ja.wikipedia.org",
        items: [
          { name: "錦市場", distance: "400 m" },
          { name: "六角堂", distance: "600 m" },
          { name: "二条城", distance: "1.6 km" },
        ],
      },
      mark: {
        button: "この場所に印をつける",
        saved: "印をつけました",
        undo: "取り消す",
        hint: "取り直した測位で保存。名前は後から、必要になったときに。",
      },
    },

    readingsTitle: "ひとつの測位が変わるもの",
    readings: [
      {
        name: "ここ",
        body: "一組の座標が名前になります —— 区、市、地方 —— そして端末がそれをどれだけ確からしいと思っているか。その下のカードはすべて、この一行の読み方のちがいです。",
      },
      {
        name: "時刻",
        body: "パソコンに設定された時計ではなく、いまいる場所が刻む時計。UTC との差と、あなたが立っているその日の日の出と日の入り。",
      },
      {
        name: "天気",
        body: "いま頭の上にあるもの。気温、体感、湿度と風、そしてその日が向かっている最高と最低。",
      },
      {
        name: "ニュース",
        body: "その位置が持ついちばん狭い名前で引いた見出し —— 市より区、府県より市。自前の報道を持たない場所には、代わりにまわりにあるものを。",
      },
      {
        name: "イベント",
        body: "この先二週間、街の近くで催されるもの。検索には lo を読んでいる言語が使われます。",
      },
      {
        name: "地図",
        body: "足元の地面、その上の現在地、残しておいた印、そして近くに置かれた投稿。ほかが待てるときは、全画面で開けます。",
      },
      {
        name: "警報とトレンド",
        body: "対応する国では発表中の地域の気象警報を、そして今その場所で伸びている検索語を表示。国が答えられないカードは、空のまま置かずに外されます。",
      },
      {
        name: "近くの人と投稿",
        body: "lo を開いている人を距離順に。そしてこの場所に置かれた言葉や写真を。投稿は、書き手が作り始めた時点の測位を持ちます。",
      },
      {
        name: "食事とカフェ",
        body: "どこで食べられて、どこにコーヒーがあるか。OpenStreetMap から、近い順に、それぞれまでの距離つきで。ここで国境に止められない二本のフィードです。",
      },
      {
        name: "Wikipedia",
        body: "まわりのランドマークを、写真とともに —— 一枚のカードとして、そして地図の上のピンの層として。立っているその場で開けます。",
      },
      {
        name: "昔の写真",
        body: "この地面がまだ別の「ここ」だったころの姿。少なくとも二十年前にこのあたりで撮られた写真を、Wikimedia Commons から、古い順に —— それぞれに年と距離を添え、カメラが立っていた場所は地図にピンで。開けば写真そのものと、撮られた地点までの道のり。いまそこに何が立っているかを見に。",
      },
      {
        name: "ラジオ",
        body: "まわりで放送中の局を、radio-browser から、近い順に —— 一度に一局だけ。ラジオのつまみがひとつなのと同じです。どのストリームもカードに載せる前にノックしてあるので、押せば沈黙ではなく音が出ます。鳴っているあいだ、音はタイルの上に自分を描き、その絵を押せば描き方が変わります。",
      },
      {
        name: "方角",
        body: "端末がどちらを向いているか。数字で、裏返せば方位盤で —— いまの高度と、動いている速さも添えて。",
      },
      {
        name: "自分のレイアウト",
        body: "その場所が提供できるカードを表示・非表示にし、タイルを自分の順に並べ替え、一覧には広さを。カードには裏面のあるものも —— 時計も、空も、針も裏返せます。サインインしていれば、この配置はブラウザに留まらず、次の端末までついてきます。",
      },
    ],

    shotAlt: "サンフランシスコに立った lo のダッシュボード、12枚のカード。地名と座標、その土地の時刻、天気、地図、場所に印をつけるボタン、近くの人、そしてこの場所のまわりのカフェ、食事どころ、Wikipedia の項目、昔の写真、ニュース、イベント、ラジオ",
    marksTitle: "ひと押しで、場所が残る",
    marksBody: "ボタンが保存するのは、画面がたまたま持っていた位置ではありません。端末にもう一度たずね、その答えを保存し、取り消しは親指がすでにある場所に置いておきます。名前は後から、一覧から —— その場所が名前を欲しがるとわかったときに。",
    marksList: [
      "押すたびに測位を取り直す。画面にあるものは使わない",
      "押しまちがいのために、その場での取り消し",
      "残したものの一覧から、名前を変える・消す",
      "いま立っている場所から、それぞれまでの距離",
      "ひとつを地図に送れば、地図がそこへ動く",
      "ほかのアプリから印を持ち込む —— Takeout・GPX・KML —— そしてアカウントまるごと ZIP で持ち出す",
    ],

    glassesTitle: "同じ地面を、眼鏡の上に",
    glassesBody: "lo は Even Realities G2 スマートグラスでも動きます。電話が同じアカウントにサインインして測位を渡し、レンズの上のダッシュボードは三つのページ —— いまいる場所、まわりにいる人、言われていること —— を、つるに添えた親指でめくります。",
    glassesList: [
      "押し続けて話す。戻ってきた書き起こしが訊きます —— これは印か、投稿か、返事か",
      "カフェやレストランを開くと、小さな地図があなたと入口と、そのあいだの通りを描きます —— 北を上に、歩けば描き直して",
      "メッセージの上で三秒。両方の端末で既読になります",
      "レンズの上も English・日本語・中文",
    ],

    glassesShotAlt: "G2 のレンズに映る lo の一ページ。カフェの名前、距離と料理の種類、その座標、そしてあなたと入口のあいだの通りを描いた北が上の小さな地図 —— 下端には区と市",
    sourcesTitle: "答えの出どころ",
    sourcesLede: "十の公開フィードは鍵もアカウントも不要で、トークンが要るのは地図だけ。答えは丸めた格子で（地名と空はおよそ 1 km、ニュースはおよそ 10 km）キャッシュされるので、移動する端末でも測位のたびに同じ問いを繰り返しません。",
    sources: [
      { name: "BigDataCloud", body: "地名、その地方、国、そして行政区分コード" },
      { name: "Open-Meteo", body: "現在の天気、その日の最高と最低、日の出、日の入り、タイムゾーン" },
      { name: "Google News", body: "地元の見出しと、このあたりで催されているもの" },
      { name: "Google Trends", body: "いまこの国で伸びている検索語" },
      { name: "Wikipedia", body: "まわりのランドマーク —— カードとして、地図のピンとして、そして地元の報道がないときの代わりとして" },
      { name: "Wikidata", body: "同じ記事を、いま読んでいる言語で" },
      { name: "Wikimedia Commons", body: "二十年以上前にこの地面で撮られた写真を、カメラの立っていた場所で引いて" },
      { name: "Overpass (OSM)", body: "どこで食べられて、どこにコーヒーがあるか。地図の描かれるところ、どこでも" },
      { name: "radio-browser", body: "まわりで放送中の局。どのストリームも載せる前に確かめて" },
      { name: "Yahoo! 天気・災害", body: "日本で発表中の気象警報を、地域の範囲まで" },
      { name: "Mapbox", body: "地図 —— ここでトークンを求める唯一の情報源" },
    ],

    quietTitle: "既定で、静か",
    quietBody: "アカウントは名前とパスワード、それだけです —— メールはなく、だから再設定のリンクもありません。名前は先にそれだけの画面で訊かれるので、打ち間違いはパスワードを渡す前に答えが返ります。lo を開いている間は、近くの人に距離と新しさを示すため現在地をサーバーと共有します。天気やニュースなどの公開情報は丸めた格子でキャッシュ。印や投稿は、自分で残すと決めたときだけ作られます。",
    quietList: [
      "名前とパスワードだけで入れる。ほかには何も要らない",
      "最後の測位はブラウザに残るので、再読み込みは端末の返事を待たずに地図を出せる",
      "アカウント画面で位置情報をオフにすれば、アプリはそれを手放す",
      "全体を通して English・日本語・中文・Français・Español・Deutsch",
    ],
  },
  fr: {
    title: "lo — Où vous êtes, à l'instant : lieu, heure, météo, actualités et carte",
    tagline: "Là où vous êtes, à l'instant même.",
    lede: "Une seule autorisation, et tout est en place. Activez la localisation et lo transforme l'endroit où vous êtes en tableau de bord : lieu, heure, météo, carte, actualités, événements et radio locaux, alertes et tendances, ce à quoi ce sol ressemblait autrefois — plus les gens et les publications à proximité. Gardez les cartes que vous voulez, redimensionnez-les, et marquez un endroit quand il compte.",
    open: "Ouvrir lo",
    source: "Code source sur GitHub",

    gateTitle: "Activez-la",
    gateLede: "Rien ici ne répond à une question sans une position, alors la porte tient lieu de tableau de bord entier au lieu d'y occuper une case. Un geste, et chaque carte sous la première ligne devient une lecture du même relevé.",
    demo: {
      gateHeading: "lo",
      gateBody: "lo part de là où vous êtes. Activez la localisation et l'heure, la météo, ce qui se passe à proximité et la carte suivent.",
      enable: "Activer la localisation",
      locating: "Localisation",
      note: "Un relevé d'exemple, à Kyoto. L'horloge donne l'heure réelle là-bas ; le reste est un instantané.",
      off: "La désactiver",
      here: {
        place: "Kyoto",
        detail: "Arrondissement de Nakagyō · Préfecture de Kyōto",
        coords: "35.0116, 135.7681",
        meta: "±12 m · à l'instant",
      },
      clock: {
        title: "Heure",
        zone: "UTC+09:00",
        sunrise: "Lever",
        sunset: "Coucher",
        sunriseAt: "05:26",
        sunsetAt: "18:32",
      },
      weather: {
        title: "Météo",
        temp: "31°",
        condition: "Partiellement nuageux",
        feels: "Ressenti",
        feelsAt: "35°",
        humidity: "Humidité",
        humidityAt: "68%",
        wind: "Vent",
        windAt: "8 km/h",
        high: "Max",
        highAt: "34°",
        low: "Min",
        lowAt: "25°",
      },
      map: {
        title: "Carte",
        you: "Vous êtes ici",
        expand: "Plein écran",
      },
      nearby: {
        title: "Actualités",
        kind: "Autour de vous",
        source: "fr.wikipedia.org",
        items: [
          { name: "Marché Nishiki", distance: "400 m" },
          { name: "Rokkaku-dō", distance: "600 m" },
          { name: "Château de Nijō", distance: "1,6 km" },
        ],
      },
      mark: {
        button: "Marquer cet endroit",
        saved: "Marqué",
        undo: "Annuler",
        hint: "Enregistré avec un relevé tout frais. Un nom viendra plus tard, s'il en réclame un.",
      },
    },

    readingsTitle: "Ce qu'un seul relevé devient",
    readings: [
      {
        name: "Ici",
        body: "Une paire de coordonnées devient un nom — l'arrondissement, la ville, la région — avec le degré de certitude de l'appareil à son sujet. Chaque carte en dessous est une lecture de cette seule ligne.",
      },
      {
        name: "Heure",
        body: "L'horloge du lieu où vous êtes plutôt que celle réglée sur votre ordinateur, son décalage avec UTC, et le lever et le coucher du soleil du jour où vous vous tenez.",
      },
      {
        name: "Météo",
        body: "Ce qu'il y a au-dessus de vous en ce moment : la température, le ressenti, l'humidité et le vent, et le maximum et le minimum vers lesquels la journée se dirige.",
      },
      {
        name: "Actualités",
        body: "Des titres classés sous le nom le plus étroit que porte votre position — l'arrondissement avant la ville, la ville avant la préfecture. Un endroit sans fil d'actualité propre reçoit à la place ce qui l'entoure.",
      },
      {
        name: "Événements",
        body: "Ce qui se passe autour de la ville pendant les deux prochaines semaines, cherché dans la langue dans laquelle vous lisez lo.",
      },
      {
        name: "Carte",
        body: "Le sol sur lequel vous êtes, votre relevé posé dessus, chaque endroit que vous avez gardé, et les publications laissées à proximité. Ouvrez-la en plein écran quand le reste de la page peut attendre.",
      },
      {
        name: "Alertes et tendances",
        body: "Les alertes météo locales en vigueur là où le pays les publie, et les recherches qui montent là où vous êtes. Les cartes auxquelles un pays ne peut pas répondre sont retirées plutôt que laissées vides.",
      },
      {
        name: "Gens et publications",
        body: "Qui a lo ouvert à proximité, par ordre de distance, et les mots ou photos que des gens ont épinglés à ce sol. Une publication garde le relevé du moment où son auteur l'a commencée.",
      },
      {
        name: "Restaurants et cafés",
        body: "Où manger et où trouver le café, d'après OpenStreetMap, du plus proche au plus lointain avec la distance de chacun. Les deux seuls flux d'ici qu'aucune frontière n'arrête.",
      },
      {
        name: "Wikipédia",
        body: "Les monuments autour de vous, avec leurs images — une carte à part entière, et une couche d'épingles sur le plan, à ouvrir là où chacun se dresse.",
      },
      {
        name: "Autrefois",
        body: "Ce à quoi ce sol ressemblait quand il était un autre ici : des photographies prises autour de cet endroit il y a au moins vingt ans, tirées de Wikimedia Commons, les plus anciennes d'abord — une année et une distance pour chacune, et une épingle sur le plan là où se tenait l'appareil. Ouvrez-en une pour l'image elle-même, et pour le chemin jusqu'à l'endroit d'où elle a été prise, afin de voir ce qui s'y dresse aujourd'hui.",
      },
      {
        name: "Radio",
        body: "Les stations qui émettent autour de vous, d'après radio-browser, la plus proche d'abord — une à la fois, comme un poste n'a qu'un seul bouton. Chaque flux est sondé avant d'être proposé, pour qu'une pression donne du son plutôt que du silence ; pendant qu'il joue, le son se dessine lui-même sur la tuile, et une pression sur le dessin en change la forme.",
      },
      {
        name: "Direction",
        body: "Vers où pointe l'appareil, en chiffre et, sur son autre face, en rose des vents — avec votre altitude et votre vitesse.",
      },
      {
        name: "Votre disposition",
        body: "Ajoutez ou masquez toute carte que le lieu peut nourrir, glissez les tuiles dans votre propre ordre, et donnez plus de place à une liste. Certaines cartes ont une seconde face — retournez l'horloge, le ciel ou l'aiguille. Connecté, l'arrangement vous suit sur l'appareil suivant au lieu de rester dans ce navigateur.",
      },
    ],

    shotAlt: "Le tableau de bord lo posé à San Francisco, douze cartes : lieu et coordonnées, heure locale, météo, carte, le bouton qui marque un endroit, qui est à proximité, et les cafés, restaurants, articles Wikipédia, photos anciennes, actualités, événements et radio autour de ce point",
    marksTitle: "Un geste garde un endroit",
    marksBody: "Le bouton n'enregistre pas la position que la page tenait par hasard — il redemande à l'appareil et enregistre cette réponse-là, puis laisse l'annulation là où votre pouce se trouve déjà. Le nom vient plus tard, depuis la liste, si l'endroit finit par en vouloir un.",
    marksList: [
      "Un relevé neuf à chaque geste, pas celui déjà à l'écran",
      "Annuler sur place, pour le geste qui était une erreur",
      "Renommer ou supprimer depuis la liste de ce que vous avez gardé",
      "La distance de chaque endroit à là où vous vous tenez maintenant",
      "Envoyez-en un vers la carte, et la carte s'y rend",
      "Importez des marques d'autres applications — Takeout, GPX, KML — et emportez tout le compte en ZIP",
    ],

    glassesTitle: "Le même sol, sur des lunettes",
    glassesBody: "lo tourne aussi sur les lunettes connectées Even Realities G2. Le téléphone se connecte au même compte et fournit le relevé ; les verres portent le tableau de bord en trois pages — où vous vous tenez, qui vous entoure, ce qui se dit — tournées d'un pouce sur la branche.",
    glassesList: [
      "Maintenez pour parler : la transcription revient en demandant si c'est une marque, une publication ou une réponse",
      "Ouvrez un café ou un restaurant et une petite carte vous dessine, la porte et les rues entre les deux — nord en haut, redessinée à mesure que vous marchez",
      "Trois secondes sur un message le marquent lu sur les deux appareils",
      "English, 日本語 et 中文 sur les verres aussi",
    ],

    glassesShotAlt: "Une page de lo sur les verres G2 : le nom d'un café, sa distance et sa cuisine, ses coordonnées, et une petite carte nord en haut qui dessine les rues entre vous et sa porte — l'arrondissement et la ville en bas",
    sourcesTitle: "D'où viennent les réponses",
    sourcesLede: "Dix flux publics n'ont besoin ni de clés ni de comptes ; seule la carte demande un jeton. Les réponses sont mises en cache sur une grille arrondie — environ un kilomètre pour le lieu et le ciel, environ dix pour les actualités — pour qu'un téléphone en mouvement ne repose pas la même question à chaque relevé.",
    sources: [
      { name: "BigDataCloud", body: "Le nom du lieu, sa région, son pays et son code de subdivision" },
      { name: "Open-Meteo", body: "La météo actuelle, le maximum et le minimum du jour, le lever, le coucher et le fuseau horaire" },
      { name: "Google News", body: "Les titres locaux, et ce qui se passe par ici" },
      { name: "Google Trends", body: "Les recherches qui montent dans ce pays en ce moment" },
      { name: "Wikipédia", body: "Les monuments autour de vous — en carte, en épingles sur le plan, et à la place du fil d'actualité là où il n'y en a pas" },
      { name: "Wikidata", body: "Le même article dans la langue dans laquelle vous lisez" },
      { name: "Wikimedia Commons", body: "Les photographies de ce sol prises il y a vingt ans ou plus, classées par l'endroit où se tenait l'appareil" },
      { name: "Overpass (OSM)", body: "Où manger et où trouver le café, partout où la carte est dessinée" },
      { name: "radio-browser", body: "Les stations qui émettent autour de vous, chaque flux vérifié avant d'être proposé" },
      { name: "Yahoo! 天気・災害", body: "Les alertes météo japonaises en vigueur, jusqu'à l'échelle locale" },
      { name: "Mapbox", body: "La carte — la seule source d'ici qui veuille un jeton" },
    ],

    quietTitle: "Silencieux par défaut",
    quietBody: "Un compte, c'est un nom et un mot de passe, rien d'autre — pas d'e-mail, donc pas de lien de réinitialisation non plus ; le nom est demandé d'abord sur son propre écran, si bien qu'une faute de frappe obtient sa réponse avant qu'un mot de passe ne soit donné. Votre position en direct est partagée avec le serveur pendant que lo est ouvert, pour que les gens à proximité voient la distance et la fraîcheur ; la météo, les actualités et les autres lectures publiques passent par des caches à grille arrondie. Les marques et les publications ne sont créées que lorsque vous choisissez d'en laisser une.",
    quietList: [
      "Un nom et un mot de passe, rien d'autre, pour se connecter",
      "Le dernier relevé reste dans le navigateur, pour qu'un rechargement ait une carte avant que l'appareil ne réponde",
      "Coupez la localisation depuis la page du compte et l'application la lâche",
      "English, 日本語, 中文, Français, Español et Deutsch partout",
    ],
  },

  es: {
    title: "lo — Dónde estás, ahora mismo: lugar, hora, tiempo, noticias y mapa",
    tagline: "Donde estás, ahora mismo.",
    lede: "Un solo permiso es toda la configuración. Activa la ubicación y lo convierte el lugar donde estás en un panel: lugar, hora, tiempo, mapa, noticias, eventos y radio locales, avisos y tendencias, cómo era este suelo antaño — además de la gente y las publicaciones cercanas. Quédate con las tarjetas que quieras, cámbiales el tamaño y marca un sitio cuando importe.",
    open: "Abrir lo",
    source: "Código en GitHub",

    gateTitle: "Actívala",
    gateLede: "Nada de esto responde a una pregunta sin una posición, así que la puerta ocupa el lugar del panel entero en vez de sentarse dentro de él. Un toque, y cada tarjeta bajo la primera línea es una lectura de la misma medición.",
    demo: {
      gateHeading: "lo",
      gateBody: "lo empieza desde donde estás. Activa la ubicación y la hora, el tiempo, lo que pasa cerca y el mapa vienen detrás.",
      enable: "Activar ubicación",
      locating: "Localizando",
      note: "Una medición de ejemplo, en Kioto. El reloj es la hora real de allí; el resto es una instantánea.",
      off: "Desactivarla",
      here: {
        place: "Kioto",
        detail: "Distrito de Nakagyō · Prefectura de Kioto",
        coords: "35.0116, 135.7681",
        meta: "±12 m · actualizado ahora mismo",
      },
      clock: {
        title: "Hora",
        zone: "UTC+09:00",
        sunrise: "Amanecer",
        sunset: "Atardecer",
        sunriseAt: "05:26",
        sunsetAt: "18:32",
      },
      weather: {
        title: "Tiempo",
        temp: "31°",
        condition: "Parcialmente nublado",
        feels: "Sensación",
        feelsAt: "35°",
        humidity: "Humedad",
        humidityAt: "68%",
        wind: "Viento",
        windAt: "8 km/h",
        high: "Máx",
        highAt: "34°",
        low: "Mín",
        lowAt: "25°",
      },
      map: {
        title: "Mapa",
        you: "Estás aquí",
        expand: "Mapa completo",
      },
      nearby: {
        title: "Noticias",
        kind: "A tu alrededor",
        source: "es.wikipedia.org",
        items: [
          { name: "Mercado Nishiki", distance: "400 m" },
          { name: "Rokkaku-dō", distance: "600 m" },
          { name: "Castillo Nijō", distance: "1,6 km" },
        ],
      },
      mark: {
        button: "Marcar este sitio",
        saved: "Marcado",
        undo: "Deshacer",
        hint: "Guardado con una medición recién tomada. El nombre puede venir después, si el sitio quiere uno.",
      },
    },

    readingsTitle: "En qué se convierte una medición",
    readings: [
      {
        name: "Aquí",
        body: "Un par de coordenadas se convierte en un nombre — el distrito, la ciudad, la región — con cuánta certeza tiene el dispositivo al respecto. Cada tarjeta debajo es una lectura de esta única línea.",
      },
      {
        name: "Hora",
        body: "El reloj del lugar en el que estás y no el que tiene puesto tu ordenador, su diferencia con UTC, y el amanecer y el atardecer del día en el que estás de pie.",
      },
      {
        name: "Tiempo",
        body: "Lo que hay sobre tu cabeza ahora: la temperatura, la sensación, la humedad y el viento, y la máxima y la mínima hacia las que va el día.",
      },
      {
        name: "Noticias",
        body: "Titulares archivados bajo el nombre más estrecho que tenga tu posición — el distrito antes que la ciudad, la ciudad antes que la prefectura. Un lugar sin agencia propia recibe en su lugar lo que tiene alrededor.",
      },
      {
        name: "Eventos",
        body: "Qué hay por la ciudad durante las próximas dos semanas, buscado en el idioma en el que lees lo.",
      },
      {
        name: "Mapa",
        body: "El suelo que pisas, tu medición sobre él, cada sitio que guardaste y las publicaciones que la gente dejó cerca. Ábrelo a pantalla completa cuando el resto de la página pueda esperar.",
      },
      {
        name: "Avisos y tendencias",
        body: "Los avisos meteorológicos locales activos donde el país los publica, y las búsquedas que suben donde estás. Las tarjetas que un país no puede responder se quitan en vez de mostrarse vacías.",
      },
      {
        name: "Gente y publicaciones",
        body: "Quién tiene lo abierto cerca, por orden de distancia, y las palabras o fotos que la gente clavó en este suelo. Una publicación conserva la medición de cuando su autor la empezó.",
      },
      {
        name: "Comida y cafés",
        body: "Dónde comer y dónde está el café, según OpenStreetMap, lo más cercano primero y con la distancia de cada uno. Los dos únicos canales de aquí que no se detienen en ninguna frontera.",
      },
      {
        name: "Wikipedia",
        body: "Los monumentos a tu alrededor, con sus imágenes — una tarjeta propia, y una capa de chinchetas en el mapa que puedes abrir allí donde cada uno se alza.",
      },
      {
        name: "Antaño",
        body: "Cómo era este suelo cuando era otro aquí: fotografías tomadas alrededor de este sitio hace al menos veinte años, sacadas de Wikimedia Commons, las más antiguas primero — un año y una distancia para cada una, y una chincheta en el mapa donde estaba la cámara. Abre una para ver la imagen en sí, y el camino hasta el punto desde el que se tomó, para ver qué se alza allí ahora.",
      },
      {
        name: "Radio",
        body: "Las emisoras que emiten a tu alrededor, según radio-browser, la más cercana primero — de una en una, como una radio tiene un solo dial. A cada emisión se le llama a la puerta antes de ofrecerla, para que al pulsar salga sonido y no silencio; mientras suena, el sonido se dibuja a sí mismo en la tarjeta, y una pulsación sobre el dibujo cambia su forma.",
      },
      {
        name: "Dirección",
        body: "Hacia dónde apunta el teléfono, como cifra y, en su otra cara, como rosa de los vientos — con tu altitud y tu velocidad.",
      },
      {
        name: "Tu disposición",
        body: "Añade u oculta cualquier tarjeta que el lugar pueda alimentar, arrastra las piezas a tu propio orden y dale más sitio a una lista. Algunas tarjetas tienen una segunda cara — dale la vuelta al reloj, al cielo o a la aguja. Con sesión iniciada, la disposición te acompaña al siguiente dispositivo en vez de quedarse en este navegador.",
      },
    ],

    shotAlt: "El panel de lo plantado en San Francisco, con doce tarjetas: lugar y coordenadas, hora local, el tiempo, un mapa, el botón que marca un sitio, quién está cerca, y los cafés, comida, artículos de Wikipedia, fotos antiguas, noticias, eventos y radio alrededor de este punto",
    marksTitle: "Un toque guarda un sitio",
    marksBody: "El botón no guarda la posición que la página tenía en la mano por casualidad — vuelve a preguntarle al dispositivo y guarda esa respuesta, y deja el deshacer donde ya está tu pulgar. El nombre llega después, desde la lista, si resulta que el sitio quiere uno.",
    marksList: [
      "Una medición nueva con cada toque, no la que ya está en pantalla",
      "Deshacer en el sitio, para el toque que fue un error",
      "Renombrar o borrar desde la lista de lo que guardaste",
      "A qué distancia queda cada sitio de donde estás ahora",
      "Manda uno al mapa, y el mapa va hasta allí",
      "Trae marcas de otras aplicaciones — Takeout, GPX, KML — y llévate la cuenta entera en un ZIP",
    ],

    glassesTitle: "El mismo suelo, en unas gafas",
    glassesBody: "lo también funciona en las gafas inteligentes Even Realities G2. El teléfono inicia sesión en la misma cuenta y aporta la medición; las lentes llevan el panel en tres páginas — dónde estás, quién te rodea, qué se dice — que se pasan con el pulgar en la patilla.",
    glassesList: [
      "Mantén pulsado para hablar: la transcripción vuelve preguntando si es una marca, una publicación o una respuesta",
      "Abre un café o un restaurante y un pequeño mapa te dibuja a ti, la puerta y las calles entre medias — con el norte arriba, redibujado mientras caminas",
      "Tres segundos sobre un mensaje lo marcan como leído en ambos dispositivos",
      "English, 日本語 y 中文 también en las lentes",
    ],

    glassesShotAlt: "Una página de lo en las lentes G2: el nombre de un café, su distancia y su cocina, sus coordenadas, y un pequeño mapa con el norte arriba que dibuja las calles entre tú y su puerta — el distrito y la ciudad abajo",
    sourcesTitle: "De dónde salen las respuestas",
    sourcesLede: "Diez canales públicos no necesitan claves ni cuentas; solo el mapa pide un token. Las respuestas se guardan en caché sobre una cuadrícula redondeada — alrededor de un kilómetro para el lugar y el cielo, unos diez para las noticias — para que un teléfono en movimiento no repita la misma pregunta en cada medición.",
    sources: [
      { name: "BigDataCloud", body: "El nombre del lugar, su región, su país y su código de subdivisión" },
      { name: "Open-Meteo", body: "El tiempo de ahora, la máxima y la mínima del día, el amanecer, el atardecer y la zona horaria" },
      { name: "Google News", body: "Titulares locales, y qué hay por aquí" },
      { name: "Google Trends", body: "Las búsquedas que suben en este país ahora" },
      { name: "Wikipedia", body: "Los monumentos a tu alrededor — como tarjeta, como chinchetas en el mapa, y supliendo a la agencia donde no la hay" },
      { name: "Wikidata", body: "El mismo artículo en el idioma en el que lees" },
      { name: "Wikimedia Commons", body: "Fotografías de este suelo tomadas hace veinte años o más, archivadas por el lugar donde estaba la cámara" },
      { name: "Overpass (OSM)", body: "Dónde comer y dónde está el café, allí donde el mapa esté dibujado" },
      { name: "radio-browser", body: "Las emisoras que emiten a tu alrededor, cada emisión comprobada antes de ofrecerla" },
      { name: "Yahoo! 天気・災害", body: "Los avisos meteorológicos activos en Japón, hasta la escala local" },
      { name: "Mapbox", body: "El mapa — la única fuente de aquí que quiere un token" },
    ],

    quietTitle: "Silencioso por defecto",
    quietBody: "Una cuenta es un nombre y una contraseña, y nada más — sin correo, así que tampoco hay enlace de recuperación; el nombre se pide primero en su propia pantalla, de modo que uno mal escrito recibe respuesta antes de entregar una contraseña. Tu posición en vivo se comparte con el servidor mientras lo está abierto, para que la gente cercana vea distancia y frescura; el tiempo, las noticias y las demás lecturas públicas usan cachés de cuadrícula redondeada. Las marcas y publicaciones solo se crean cuando eliges dejar una.",
    quietList: [
      "Un nombre y una contraseña, y nada más, para entrar",
      "La última medición se queda en el navegador, así que una recarga tiene mapa antes de que el dispositivo conteste",
      "Apaga la ubicación desde la página de la cuenta y la aplicación la suelta",
      "English, 日本語, 中文, Français, Español y Deutsch en todas partes",
    ],
  },

  de: {
    title: "lo — Wo du gerade bist: Ort, Uhrzeit, Wetter, Nachrichten und Karte",
    tagline: "Wo du bist, genau jetzt.",
    lede: "Eine Berechtigung ist die ganze Einrichtung. Schalte den Standort ein, und lo macht aus dem Ort, an dem du bist, ein Dashboard: Ort, Uhrzeit, Wetter, Karte, lokale Nachrichten, Veranstaltungen und Radio, Warnungen und Trends, wie dieser Boden damals aussah — dazu die Menschen und Beiträge in der Nähe. Behalte die Karten, die du willst, ändere ihre Größe, und markiere eine Stelle, wenn sie zählt.",
    open: "lo öffnen",
    source: "Quellcode auf GitHub",

    gateTitle: "Schalte ihn ein",
    gateLede: "Nichts hier beantwortet eine Frage ohne eine Position, also steht das Tor für das ganze Dashboard, statt darin zu sitzen. Ein Tippen, und jede Karte unter der ersten Zeile ist eine Lesart derselben Ortung.",
    demo: {
      gateHeading: "lo",
      gateBody: "lo beginnt dort, wo du bist. Schalte den Standort ein, und die Uhrzeit, das Wetter, was in der Nähe passiert und die Karte folgen.",
      enable: "Standort einschalten",
      locating: "Orten",
      note: "Eine Beispiel-Ortung, in Kyōto. Die Uhr zeigt die echte Zeit dort; der Rest ist eine Momentaufnahme.",
      off: "Wieder ausschalten",
      here: {
        place: "Kyōto",
        detail: "Bezirk Nakagyō · Präfektur Kyōto",
        coords: "35.0116, 135.7681",
        meta: "±12 m · gerade aktualisiert",
      },
      clock: {
        title: "Uhrzeit",
        zone: "UTC+09:00",
        sunrise: "Aufgang",
        sunset: "Untergang",
        sunriseAt: "05:26",
        sunsetAt: "18:32",
      },
      weather: {
        title: "Wetter",
        temp: "31°",
        condition: "Teils bewölkt",
        feels: "Gefühlt",
        feelsAt: "35°",
        humidity: "Luftfeuchte",
        humidityAt: "68%",
        wind: "Wind",
        windAt: "8 km/h",
        high: "Max",
        highAt: "34°",
        low: "Min",
        lowAt: "25°",
      },
      map: {
        title: "Karte",
        you: "Du bist hier",
        expand: "Ganze Karte",
      },
      nearby: {
        title: "Nachrichten",
        kind: "Um dich herum",
        source: "de.wikipedia.org",
        items: [
          { name: "Nishiki-Markt", distance: "400 m" },
          { name: "Rokkaku-dō", distance: "600 m" },
          { name: "Burg Nijō", distance: "1,6 km" },
        ],
      },
      mark: {
        button: "Diese Stelle markieren",
        saved: "Markiert",
        undo: "Rückgängig",
        hint: "Gespeichert mit einer frischen Ortung. Ein Name kommt später, falls die Stelle einen will.",
      },
    },

    readingsTitle: "Was aus einer Ortung wird",
    readings: [
      {
        name: "Hier",
        body: "Aus einem Koordinatenpaar wird ein Name — der Bezirk, die Stadt, die Region — samt der Gewissheit, die das Gerät dabei hat. Jede Karte darunter ist eine Lesart dieser einen Zeile.",
      },
      {
        name: "Uhrzeit",
        body: "Die Uhr des Ortes, an dem du bist, statt der, auf die dein Rechner gestellt ist, ihr Abstand zu UTC, und Sonnenaufgang und Sonnenuntergang des Tages, in dem du stehst.",
      },
      {
        name: "Wetter",
        body: "Was gerade über dir ist: die Temperatur, wie sie sich anfühlt, Luftfeuchte und Wind, und der Höchst- und Tiefstwert, auf den der Tag zuläuft.",
      },
      {
        name: "Nachrichten",
        body: "Schlagzeilen, abgelegt unter dem engsten Namen, den deine Position trägt — der Bezirk vor der Stadt, die Stadt vor der Präfektur. Ein Ort ohne eigene Nachrichten bekommt stattdessen, was um ihn herum liegt.",
      },
      {
        name: "Veranstaltungen",
        body: "Was in den nächsten zwei Wochen rund um die Stadt läuft, gesucht in der Sprache, in der du lo liest.",
      },
      {
        name: "Karte",
        body: "Der Boden, auf dem du stehst, deine Ortung darauf, jede Stelle, die du behalten hast, und die Beiträge, die Menschen in der Nähe hinterlassen haben. Öffne sie im Vollbild, wenn der Rest der Seite warten kann.",
      },
      {
        name: "Warnungen und Trends",
        body: "Aktive lokale Wetterwarnungen, wo das Land sie herausgibt, und die Suchanfragen, die dort steigen, wo du bist. Karten, die ein Land nicht beantworten kann, werden weggelassen statt leer gezeigt.",
      },
      {
        name: "Menschen und Beiträge",
        body: "Wer lo in der Nähe geöffnet hat, nach Entfernung geordnet, und die Worte oder Fotos, die Menschen an diesen Boden geheftet haben. Ein Beitrag behält die Ortung von dem Moment, in dem sein Verfasser ihn begann.",
      },
      {
        name: "Essen und Cafés",
        body: "Wo es Essen gibt und wo den Kaffee, aus OpenStreetMap, das Nächste zuerst und jeweils mit Entfernung. Die zwei einzigen Feeds hier, die an keiner Grenze haltmachen.",
      },
      {
        name: "Wikipedia",
        body: "Die Sehenswürdigkeiten um dich herum, mit ihren Bildern — als eigene Karte und als Nadelschicht auf dem Stadtplan, zu öffnen dort, wo jede von ihnen steht.",
      },
      {
        name: "Damals",
        body: "Wie dieser Boden aussah, als er ein anderes Hier war: Fotografien, die rund um diese Stelle vor mindestens zwanzig Jahren aufgenommen wurden, aus Wikimedia Commons, die ältesten zuerst — zu jeder ein Jahr und eine Entfernung, und eine Nadel auf dem Stadtplan dort, wo die Kamera stand. Öffne eine für das Bild selbst, und für den Weg zu der Stelle, von der aus es aufgenommen wurde — um zu sehen, was dort heute steht.",
      },
      {
        name: "Radio",
        body: "Die Sender, die um dich herum senden, aus radio-browser, der nächste zuerst — einer nach dem anderen, so wie ein Radio einen einzigen Drehknopf hat. An jeden Stream wird angeklopft, bevor er angeboten wird, damit ein Druck Klang gibt und nicht Stille; während er spielt, zeichnet der Klang sich selbst auf die Kachel, und ein Druck auf die Zeichnung ändert ihre Form.",
      },
      {
        name: "Richtung",
        body: "Wohin das Gerät zeigt, als Zahl und, auf der anderen Seite, als Windrose — dazu, wie hoch du bist und wie schnell du dich bewegst.",
      },
      {
        name: "Deine Anordnung",
        body: "Blende jede Karte ein oder aus, die der Ort füttern kann, zieh die Kacheln in deine eigene Reihenfolge und gib einer Liste mehr Platz. Manche Karten haben eine zweite Seite — dreh die Uhr, den Himmel oder die Nadel um. Angemeldet zieht die Anordnung mit dir aufs nächste Gerät, statt in diesem Browser zu bleiben.",
      },
    ],

    shotAlt: "Das lo-Dashboard in San Francisco, zwölf Karten tief: Ort und Koordinaten, die Ortszeit, das Wetter, ein Stadtplan, der Knopf, der eine Stelle markiert, wer in der Nähe ist, und die Cafés, Essensorte, Wikipedia-Einträge, alten Fotos, Nachrichten, Veranstaltungen und das Radio rund um diesen Punkt",
    marksTitle: "Ein Tippen behält eine Stelle",
    marksBody: "Der Knopf speichert nicht die Position, die die Seite zufällig gerade hielt — er fragt das Gerät noch einmal und speichert diese Antwort, und lässt das Rückgängig dort, wo dein Daumen schon ist. Ein Name kommt später, aus der Liste, falls die Stelle doch einen haben will.",
    marksList: [
      "Bei jedem Tippen eine frische Ortung, nicht die, die schon auf dem Bildschirm steht",
      "Rückgängig an Ort und Stelle, für das Tippen, das ein Versehen war",
      "Umbenennen oder löschen aus der Liste dessen, was du behalten hast",
      "Wie weit jede Stelle von dort entfernt ist, wo du gerade stehst",
      "Schick eine auf die Karte, und die Karte fährt dorthin",
      "Bring Markierungen aus anderen Apps mit — Takeout, GPX, KML — und nimm das ganze Konto als ZIP wieder mit",
    ],

    glassesTitle: "Derselbe Boden, auf einer Brille",
    glassesBody: "lo läuft auch auf der Smartbrille Even Realities G2. Das Telefon meldet sich am selben Konto an und liefert die Ortung; die Gläser tragen das Dashboard als drei Seiten — wo du stehst, wer um dich ist, was gesagt wird — umgeblättert mit dem Daumen am Bügel.",
    glassesList: [
      "Gedrückt halten und sprechen: die Abschrift kommt zurück und fragt, ob sie eine Markierung, ein Beitrag oder eine Antwort ist",
      "Öffne ein Café oder ein Restaurant, und eine kleine Karte zeichnet dich, die Tür und die Straßen dazwischen — Norden oben, neu gezeichnet, während du gehst",
      "Drei Sekunden auf einer Nachricht, und sie gilt auf beiden Geräten als gelesen",
      "English, 日本語 und 中文 auch auf den Gläsern",
    ],

    glassesShotAlt: "Eine Seite von lo auf den G2-Gläsern: der Name eines Cafés, seine Entfernung und Küche, seine Koordinaten, und eine kleine Karte mit Norden oben, die die Straßen zwischen dir und seiner Tür zeichnet — unten der Bezirk und die Stadt",
    sourcesTitle: "Woher die Antworten kommen",
    sourcesLede: "Zehn öffentliche Feeds brauchen weder Schlüssel noch Konten; nur die Karte will ein Token. Antworten werden auf einem gerundeten Raster zwischengespeichert — etwa ein Kilometer für Ort und Himmel, etwa zehn für die Nachrichten — damit ein Telefon in Bewegung nicht bei jeder Ortung dieselbe Frage wiederholt.",
    sources: [
      { name: "BigDataCloud", body: "Der Ortsname, seine Region, sein Land und sein Untergliederungscode" },
      { name: "Open-Meteo", body: "Das Wetter jetzt, Höchst- und Tiefstwert des Tages, Sonnenaufgang, Sonnenuntergang und die Zeitzone" },
      { name: "Google News", body: "Lokale Schlagzeilen, und was hier in der Gegend läuft" },
      { name: "Google Trends", body: "Die Suchanfragen, die in diesem Land gerade steigen" },
      { name: "Wikipedia", body: "Die Sehenswürdigkeiten um dich herum — als Karte, als Nadeln auf dem Stadtplan, und als Ersatz für die Nachrichten, wo es keine gibt" },
      { name: "Wikidata", body: "Derselbe Artikel in der Sprache, in der du liest" },
      { name: "Wikimedia Commons", body: "Fotografien dieses Bodens, vor zwanzig Jahren oder mehr aufgenommen, abgelegt nach dem Standort der Kamera" },
      { name: "Overpass (OSM)", body: "Wo es Essen gibt und wo den Kaffee, überall dort, wo die Karte gezeichnet ist" },
      { name: "radio-browser", body: "Die Sender, die um dich herum senden, jeder Stream geprüft, bevor er angeboten wird" },
      { name: "Yahoo! 天気・災害", body: "Aktive japanische Wetterwarnungen, bis hinunter auf die örtliche Ebene" },
      { name: "Mapbox", body: "Die Karte — die einzige Quelle hier, die ein Token verlangt" },
    ],

    quietTitle: "Leise von Haus aus",
    quietBody: "Ein Konto ist ein Name und ein Passwort, sonst nichts — keine E-Mail, also auch kein Link zum Zurücksetzen; der Name wird zuerst auf einem eigenen Bildschirm abgefragt, sodass ein vertippter beantwortet ist, bevor ein Passwort hergegeben wird. Deine Live-Position wird mit dem Server geteilt, solange lo geöffnet ist, damit Menschen in der Nähe Entfernung und Aktualität sehen; Wetter, Nachrichten und andere öffentliche Lesarten laufen über Caches mit gerundetem Raster. Markierungen und Beiträge entstehen nur, wenn du dich entscheidest, eine zu hinterlassen.",
    quietList: [
      "Ein Name und ein Passwort, sonst nichts, zum Anmelden",
      "Die letzte Ortung bleibt im Browser, damit ein Neuladen eine Karte hat, bevor das Gerät antwortet",
      "Schalte den Standort auf der Kontoseite aus, und die App lässt ihn los",
      "English, 日本語, 中文, Français, Español und Deutsch überall",
    ],
  },
};

const LANGUAGES = [
  { code: "en", label: "EN" },
  { code: "zh", label: "ZH" },
  { code: "ja", label: "JP" },
  { code: "fr", label: "FR" },
  { code: "es", label: "ES" },
  { code: "de", label: "DE" },
];

const STORAGE_KEY = "gcc3-lang";

// Remembered choice first, then what the browser asks for, then English.
const initialLanguage = () => {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && STRINGS[saved]) return saved;
  } catch {
    // storage can be unavailable; fall through to the browser's language
  }
  const browser = (navigator.language || "").toLowerCase();
  if (browser.startsWith("zh")) return "zh";
  if (browser.startsWith("ja")) return "ja";
  if (browser.startsWith("fr")) return "fr";
  if (browser.startsWith("es")) return "es";
  if (browser.startsWith("de")) return "de";
  return "en";
};

const useStrings = () => {
  const [language, setLanguage] = useState(initialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const choose = (next) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // not being able to remember it is not a reason to refuse the change
    }
    setLanguage(next);
  };

  return { t: STRINGS[language], language, languages: LANGUAGES, setLanguage: choose };
};

export { useStrings };
