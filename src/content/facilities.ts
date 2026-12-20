import type { L } from "@/i18n/core";

// Facilities tab (Information → Facilities): appliances, wall switches, the Unit 403 kitchen cabinets and
// waste sorting. Edit the wording here; the layout lives in components/FacilitiesView.tsx.
// Photos are in public/images/facilities/. Korean names (`ko`) match the labels on the machines and panels,
// so they stay in Korean on both the English and the Chinese page.

export type ApplianceCategory = "kitchen" | "living" | "laundry" | "smart-home";

export type Appliance = {
  category: ApplianceCategory;
  name: string;
  ko: string;
  description: string;
  photo: string;
  /** "contain" shows a product shot whole on a white tile; "cover" fills the tile. */
  fit: "cover" | "contain";
  video: string;
  manual?: string;
  /** Small note under the buttons, e.g. "Video in Korean". */
  videoNote?: string;
};

export type Glyph = "power" | "bulb" | "allOff" | "gas" | "elevator" | "hallway" | "info";
export type CabinetIcon = "mug" | "bowl" | "plate" | "glass";

export function facilitiesContent(L: L) {
  const koreanVideo = L("Video in Korean", "视频为韩语");

  const filters: { key: ApplianceCategory | "all"; label: string }[] = [
    { key: "all", label: L("All", "全部") },
    { key: "kitchen", label: L("Kitchen", "厨房") },
    { key: "living", label: L("Living", "客厅") },
    { key: "laundry", label: L("Laundry", "洗衣") },
    { key: "smart-home", label: L("Smart Home", "智能家居") },
  ];
  const categoryLabel = Object.fromEntries(filters.map((f) => [f.key, f.label])) as Record<ApplianceCategory, string>;

  const appliances: Appliance[] = [
    {
      category: "laundry",
      name: L("LG Objet Styler", "LG Objet Styler 衣物护理机"),
      ko: "LG 오브제 스타일러",
      description: L("Refreshes, steams and dries clothes overnight.", "一夜之间为衣物除味、蒸汽护理并烘干。"),
      photo: "/images/facilities/lg-objet-styler.webp",
      fit: "cover",
      video: "https://www.youtube.com/watch?v=ZU3rFCwCN04",
      manual: "https://gscs-b2c.lge.com/open/downloadFile?fileId=gN7JRKUjE7mifFyfQQblFg",
    },
    {
      category: "laundry",
      name: L("LG TROMM Front-Load Washer 17 kg", "LG TROMM 17 公斤滚筒洗衣机"),
      ko: "LG 트롬 드럼세탁기",
      description: L("Front-load washer with Speed Wash, Tub Clean and a cold-to-95 °C range.", "滚筒洗衣机，支持快速洗、筒杀菌，水温冷水至 95℃。"),
      photo: "/images/facilities/lg-tromm-washer.webp",
      fit: "contain",
      video: "https://www.youtube.com/watch?v=E1pNo12rRRY",
      manual: "https://gscs-b2c.lge.com/open/downloadFile?fileId=uWb4tU6mCMPtYpGcxFjVg",
    },
    {
      category: "laundry",
      name: L("LG TROMM Dryer 18 kg", "LG TROMM 18 公斤烘干机"),
      ko: "LG 트롬 건조기",
      description: L("Heat-pump dryer; clean the lint filter and empty the water tank before each load.", "热泵烘干机；每次烘干前请清理滤网并倒空水箱。"),
      photo: "/images/facilities/lg-tromm-dryer.webp",
      fit: "contain",
      video: "https://www.youtube.com/watch?v=PM3jfI8r3V0",
      manual: "https://gscs-b2c.lge.com/open/downloadFile?fileId=mGCnvoAbUakiHpPGVXEQ",
    },
    {
      category: "kitchen",
      name: L("Cuckoo Dual Smart Induction", "福库双区智能电磁炉"),
      ko: "쿠쿠 듀얼 스마트 인덕션",
      description: L("Two-zone induction cooktop for everyday cooking.", "双区电磁炉，满足日常烹饪。"),
      photo: "/images/facilities/cuckoo-dual-induction.webp",
      fit: "cover",
      video: "https://www.youtube.com/watch?v=n2kmL6XSct4",
      manual: "https://cdn.cuckoo.co.kr/upload_cuckoo/_bo_rep/manual/file_44831c1e-eba3-4977-b55c-24518c2f80b3.pdf",
      videoNote: koreanVideo,
    },
    {
      category: "kitchen",
      name: L("Haatz Single Induction", "Haatz 单头电磁炉"),
      ko: "하츠 1구 인덕션",
      description: L("Single-zone induction cooktop with a timer.", "带定时功能的单头电磁炉。"),
      photo: "/images/facilities/haatz-single-induction.webp",
      fit: "contain",
      video: "https://www.youtube.com/watch?v=nRSFfk6x3_g",
      videoNote: koreanVideo,
    },
    {
      category: "kitchen",
      name: L("Cuckoo Food Waste Dryer", "福库厨余垃圾处理机"),
      ko: "쿠쿠 건조분쇄형 음식물처리기",
      description: L("Dries and grinds food scraps to a small, odor-free powder.", "烘干并粉碎厨余，减量且无异味。"),
      photo: "/images/facilities/cuckoo-food-waste-dryer.webp",
      fit: "cover",
      video: "https://www.youtube.com/watch?v=CpAlkmQDpko",
      videoNote: koreanVideo,
    },
    {
      category: "kitchen",
      name: L("LG DIOS Objet Dishwasher", "LG DIOS Objet 洗碗机"),
      ko: "LG 디오스 오브제 식기세척기",
      description: L("Built-in dishwasher; the 1-Hour cycle suits everyday loads.", "嵌入式洗碗机；日常餐具推荐 1 小时程序。"),
      photo: "/images/facilities/lg-dios-dishwasher.webp",
      fit: "cover",
      video: "https://www.youtube.com/watch?v=stoKg4GYVXo",
      manual: "https://media.us.lg.com/m/3608832ab08ed98d/original/LDTH5554_LDPH5554_2024_Owners_Manual_Dishwasher.pdf",
    },
    {
      category: "kitchen",
      name: L("Cuckoo 6-Place Dishwasher", "福库6人份洗碗机"),
      ko: "쿠쿠 6인용 식기세척기",
      description: L("Compact countertop dishwasher; use dishwasher detergent only.", "小巧台式洗碗机；请只使用洗碗机专用洗涤剂。"),
      photo: "/images/facilities/cuckoo-slim-dishwasher.webp",
      fit: "cover",
      video: "https://www.youtube.com/watch?v=jz5Dlm_ZA5o",
      manual: "https://cdn.cuckoo.co.kr/upload_cuckoo/_bo_rep/manual/file_6689c330-84ec-4dcb-a93d-af62f0e0e6bb.pdf",
      videoNote: koreanVideo,
    },
    {
      category: "kitchen",
      name: L("LG PuriCare Dual Water Purifier", "LG PuriCare 双出水净水器"),
      ko: "LG 퓨리케어 듀얼 정수기",
      description: L(
        "Right spout: cold, hot and purified water. Left spout: wash water for produce, not for drinking.",
        "右侧出冷水、热水和净水；左侧为果蔬洗涤水，不可饮用。",
      ),
      photo: "/images/facilities/lg-puricare-dual-water-purifier.webp",
      fit: "cover",
      video: "https://www.youtube.com/watch?v=6MFbKwI6yaw",
      manual: "https://gscs-b2c.lge.com/open/downloadFile?fileId=z5BzTVYHDLt2tB1XH4XUZA",
      videoNote: koreanVideo,
    },
    {
      category: "living",
      name: L("Roborock Robot Vacuum", "石头扫地机器人"),
      ko: "로보락 로봇청소기",
      description: L("Vacuums and mops on its own; press Home to send it back to the dock.", "自动吸尘、拖地；按回充键返回基站。"),
      photo: "/images/facilities/roborock-robot-vacuum.webp",
      fit: "contain",
      video: "https://www.youtube.com/watch?v=Y-MuxLEclAA",
      manual: "https://support.roborock.com/hc/en-us/articles/46137766975001-Roborock-Qrevo-Pro-CE-DE-EN-ES-FI-FR-IT-NL-NO-PL-SE-User-Manual",
      // The video is in English, so the English page needs no note.
      videoNote: L("", "视频为英语") || undefined,
    },
    {
      category: "living",
      name: L("LG PuriCare 360° Slim Air Purifier", "LG PuriCare 360° Slim 空气净化器"),
      ko: "LG 퓨리케어 360 공기청정기",
      description: L("Cleans the air from all sides; use Sleep mode at night.", "360°净化空气；夜间可使用睡眠模式。"),
      photo: "/images/facilities/lg-puricare-360-slim.webp",
      fit: "cover",
      video: "https://www.youtube.com/watch?v=657TwSLeN6Q",
      videoNote: koreanVideo,
    },
    {
      category: "smart-home",
      name: L("Commax Smart Home Wall Pad", "Commax 智能家居墙板"),
      ko: "코맥스 스마트홈 월패드",
      description: L("Lights, gas lock, heating, door entry and elevator calls in one panel.", "照明、燃气关锁、供暖、门禁与电梯呼叫集于一块面板。"),
      photo: "/images/facilities/commax-wall-pad.webp",
      fit: "contain",
      video: "https://www.youtube.com/watch?v=SulFSot0S7s",
      manual: "https://www.greenhomenet.co.kr/data/CAV-1000YD.pdf",
      videoNote: koreanVideo,
    },
  ];

  const sections = [
    { id: "appliances", label: L("Home Appliances", "室内家电") },
    { id: "room-controls", label: L("Switches & Panels", "开关与面板") },
    { id: "kitchen-storage", label: L("Kitchen Storage (403)", "厨房收纳（403）") },
    { id: "waste-recycling", label: L("Waste & Recycling", "垃圾分类") },
  ];

  const appliancesIntro = {
    eyebrow: L("Appliance Guide", "家电指南"),
    title: L("Home Appliances", "室内家电"),
    body: L(
      "Everything in the units is ready to use. Find your appliance below for a how-to video and the owner’s manual. The Korean name matches the label on each machine.",
      "房间内的设备均可直接使用。找到对应家电即可查看操作视频与使用说明书。韩文名称与机器上的标识一致。",
    ),
    filterLegend: L("Filter by room", "按区域筛选"),
    video: L("Video", "视频"),
    manual: L("Manual", "说明书"),
    videoSr: (name: string) => L(`: ${name} on YouTube (opens in a new tab)`, `：${name}（在新标签页打开 YouTube）`),
    manualSr: (name: string) => L(`: ${name} owner’s manual (opens in a new tab)`, `：${name}使用说明书（在新标签页打开）`),
    footnote: L(
      "※ Videos and manuals come from the manufacturers and may show a slightly different model. If anything does not work as expected, please contact the host.",
      "※ 视频与说明书来自各制造商，演示机型可能与实际略有不同。如设备使用中遇到问题，请联系管理人员。",
    ),
    fullGuide: { label: L("Full appliance manual guide", "完整家电说明书指南"), href: "https://remaster201906-netizen.github.io/home-appliances-guide/" },
  };

  const controls = {
    eyebrow: L("Room Controls", "房间控制"),
    title: L("Switches & Panels", "开关与面板"),
    body: L(
      "Heating and lights are on the wall switch in the room; the entrance panel by the front door turns everything off when you go out. The panel buttons are labelled in Korean, so each one is listed with its Korean name.",
      "地暖与照明由房间内的墙面开关控制；外出时可用玄关面板一键关闭。面板按钮为韩文标识，下方均附有对应的韩文名称。",
    ),
    heating: {
      title: L("Heating", "地暖"),
      art: L("Wall switch with the heating display and controls marked", "墙面开关，标出地暖显示屏与按键"),
      steps: [
        L("Press the power button at the bottom left to turn the heating on.", "按左下角的电源键开启地暖。"),
        L("Set the temperature you want with ▲ / ▼.", "用 ▲ / ▼ 设定所需温度。"),
        L("Press the power button again to turn the heating off.", "再次按电源键即可关闭地暖。"),
      ],
      note: L("The screen shows both the current room temperature and the temperature you set.", "屏幕同时显示当前室温与设定温度。"),
    },
    lights: {
      title: L("Lights", "室内照明"),
      art: L("Wall switch with light buttons 1, 2 and 3 marked", "墙面开关，标出灯泡按钮 1、2、3"),
      panelArt: L("Entrance panel with the Hallway Light button marked", "玄关面板，标出走廊灯按钮"),
      steps: [
        L("Bulb buttons 1 · 2 · 3 turn each light on or off.", "灯泡按钮 1 · 2 · 3 分别开关各处照明。"),
        L("The hallway light is on the entrance panel: press Hallway Light (복도등).", "走廊灯在玄关面板上：按“走廊灯（복도등）”。"),
        L(
          "Going out? Press All Off (일괄소등) on the entrance panel to turn every light off at once.",
          "外出时按玄关面板上的“一键关灯（일괄소등）”，一次关闭所有照明。",
        ),
      ],
      note: L("When you come back, turn the lights on again at each switch.", "回来后，可在各开关上重新开灯。"),
    },
    panel: {
      title: L("Entrance Panel", "玄关面板"),
      art: L("Entrance panel with five buttons", "带五个按钮的玄关面板"),
      buttons: [
        { glyph: "allOff" as Glyph, name: L("All Off", "一键关灯"), ko: "일괄소등", text: L("Turns off every indoor light at once", "一次关闭所有室内照明") },
        { glyph: "gas" as Glyph, name: L("Gas Shut-off", "燃气切断"), ko: "가스차단", text: L("Closes the gas supply", "切断燃气供应") },
        { glyph: "elevator" as Glyph, name: L("Elevator", "电梯"), ko: "엘리베이터", text: L("Calls the elevator to your floor", "呼叫电梯到本层") },
        { glyph: "hallway" as Glyph, name: L("Hallway Light", "走廊灯"), ko: "복도등", text: L("Turns the hallway light on or off", "开关走廊灯") },
        { glyph: "info" as Glyph, name: L("Info", "信息"), ko: "정보", text: L("Date, time and daily information", "日期、时间与生活信息") },
      ],
    },
    gas: {
      eyebrow: L("04 · Caution", "04 · 注意"),
      title: L("Gas Shut-off", "燃气切断"),
      screen: L("Screen shows “가스차단 설정중”", "屏幕显示“가스차단 설정중”"),
      points: [
        L("Pressing Gas Shut-off on the entrance panel closes the gas supply.", "按下玄关面板上的“燃气切断”会切断燃气供应。"),
        L("If you are not sure how to restore it, please do not try to change it yourself.", "如不清楚恢复方法，请勿自行操作。"),
        L("If you need gas or something seems wrong, please contact the host.", "如需使用燃气或遇到问题，请联系管理人员。"),
      ],
    },
    glance: {
      title: L("At a Glance", "快速指南"),
      items: [
        { glyph: "power" as Glyph, label: L("Heating", "地暖"), value: L("Power → ▲ / ▼", "电源 → ▲ / ▼") },
        { glyph: "bulb" as Glyph, label: L("Lights", "室内照明"), value: L("Bulbs 1 · 2 · 3", "灯泡 1 · 2 · 3") },
        { glyph: "allOff" as Glyph, label: L("Going out", "外出时"), value: L("All Off", "一键关灯") },
        { glyph: "hallway" as Glyph, label: L("Hallway", "走廊"), value: L("Hallway Light", "走廊灯") },
        { glyph: "gas" as Glyph, label: L("Gas", "燃气"), value: L("Only when needed", "仅在需要时操作") },
      ],
    },
    original: {
      label: L("View the original guide (Korean)", "查看原版指南（韩文）"),
      alt: L("Original on-site switch guide in Korean", "现场开关使用指南原版（韩文）"),
    },
  };

  const kitchen = {
    eyebrow: L("Kitchenware", "厨具"),
    title: L("Kitchen Storage", "厨房收纳"),
    badge: L("Unit 403 only", "仅限403室"),
    body: L(
      "This layout is for the kitchen in Unit 403. Everyday tableware is in the four upper cabinets above the sink. Lift a cabinet door to open it; the numbers on the photo match the list below.",
      "以下布局仅适用于403室厨房。日常餐具放在水槽上方的四个吊柜中，向上掀起柜门即可打开。照片上的编号与下方列表一一对应。",
    ),
    photoAlt: L("Kitchen in Unit 403 with the four upper cabinets open", "403室厨房，四个吊柜均已打开"),
    cabinetLabel: L("403 · Cabinet", "403 · 吊柜"),
    // `x` is the left position of the number on the photo, in percent.
    cabinets: [
      { x: 19.6, icon: "mug" as CabinetIcon, name: L("Mugs", "马克杯"), ko: "머그컵", text: L("Coffee and tea mugs", "咖啡杯与茶杯") },
      { x: 37.6, icon: "bowl" as CabinetIcon, name: L("Metal Tableware", "金属餐具"), ko: "금속 식기", text: L("Brass bowls and plates", "黄铜碗与盘") },
      { x: 55.5, icon: "plate" as CabinetIcon, name: L("Plates & Bowls", "盘子与碗"), ko: "접시 및 공기", text: L("Dinner plates, rice and soup bowls", "餐盘、饭碗与汤碗") },
      { x: 73.6, icon: "glass" as CabinetIcon, name: L("Glasses & Cups", "玻璃杯与杯子"), ko: "유리잔 및 컵", text: L("Drinking glasses and cups", "饮水玻璃杯与杯子") },
    ],
    note: L("Please return kitchenware to its original cabinet after use.", "使用后请将餐具放回原来的吊柜。"),
  };

  const basement = L("B1 · Basement parking", "地下一层 · 停车场");
  const waste = {
    eyebrow: L("Housekeeping", "生活指南"),
    title: L("Waste & Recycling", "垃圾分类"),
    body: L(
      "Sort recyclables in the unit, then take them down to the waste area on B1. Food waste goes in the B1 machine, which needs a card from the host.",
      "可回收物请先在房间内分类，再带到地下一层的垃圾处理区。厨余垃圾投入地下一层的处理机，需向管理人员索取专用卡。",
    ),
    steps: [
      {
        place: L("In the unit · Utility room", "房间内 · 多功能间"),
        title: L("Recycling Bags", "分类回收袋"),
        ko: "숙소 내부 분리수거함",
        photo: "/images/facilities/waste-recycling-bags.webp",
        alt: L("Three recycling bags labelled Plastic, Paper and Can in the utility room", "多功能间内标有塑料、纸类、易拉罐的三个分类袋"),
        points: [
          L("Sort recyclables into the matching bag: Plastic, Paper or Can.", "请将可回收物放入对应的袋子：塑料、纸类或易拉罐。"),
          L("Rinse bottles and cans and flatten boxes first.", "瓶罐请先冲洗，纸箱请先压平。"),
        ],
      },
      {
        place: basement,
        title: L("Disposal Area", "垃圾处理区"),
        ko: "지하 1층 쓰레기 배출장",
        photo: "/images/facilities/waste-b1-entrance.webp",
        alt: L("Waste area entrance on the basement level with a clothing collection box", "地下一层垃圾处理区入口，设有旧衣回收箱"),
        points: [
          L("Take the elevator to B1. The waste area is in the basement parking.", "乘电梯至地下一层，垃圾处理区位于地下停车场。"),
          L("The green box by the entrance is for old clothes and shoes.", "入口旁的绿色箱子用于回收旧衣物和鞋子。"),
        ],
      },
      {
        place: basement,
        title: L("Recycling Room", "分类回收间"),
        ko: "재활용 분리수거장",
        photo: "/images/facilities/waste-b1-recycling.webp",
        alt: L("Recycling room on the basement level with labelled bins for plastics and paper packs", "地下一层回收间，设有塑料与纸盒分类箱"),
        points: [
          L("Empty your recycling bags into the bins marked for each type.", "请将回收袋中的物品分别倒入对应标识的回收箱。"),
          L("Follow the labels on the wall: plastics, paper packs and more.", "请按墙上的标识分类：塑料、纸盒等。"),
        ],
      },
      {
        place: basement,
        title: L("Food Waste", "厨余垃圾"),
        ko: "음식물 쓰레기 배출기",
        photo: "/images/facilities/waste-b1-food.webp",
        alt: L("Food waste machines with card readers on the basement level", "地下一层带刷卡器的厨余垃圾处理机"),
        points: [L("Drain the liquid, then empty food waste into the machine on B1.", "沥干水分后，将厨余垃圾倒入地下一层的处理机。")],
        card: L("The machine opens with a food waste card. Please ask the host for the card.", "处理机需刷厨余垃圾卡才能开启，请向管理人员索取。"),
      },
    ],
  };

  return { filters, categoryLabel, appliances, sections, appliancesIntro, controls, kitchen, waste };
}
