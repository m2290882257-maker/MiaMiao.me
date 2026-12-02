export type LocalizedAwardText = {
  en: string;
  zh: string;
};

export type AwardItem = {
  id: string;
  competition: LocalizedAwardText;
  award: LocalizedAwardText;
  project?: LocalizedAwardText;
  date: string;
  year: number;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};

/**
 * English is the presentation language. Chinese certificate wording is retained
 * alongside it so later localisation never has to be reconstructed from images.
 */
export const portraitAwards: readonly AwardItem[] = [
  {
    id: "china-creative-jiangsu-third-finalecho",
    competition: {
      en: "20th China Creative Challenges Contest",
      zh: "第二十届中国好创意暨全国数字艺术设计大赛",
    },
    award: { en: "Jiangsu Third Prize", zh: "江苏赛区研究生组三等奖" },
    project: {
      en: "FinalEcho — Posthuman Narrative Game Design",
      zh: "FinalEcho——后人类叙事游戏设计",
    },
    date: "2026-08-14",
    year: 2026,
    image: {
      src: "/awards/2026-china-creative-jiangsu-third-finalecho.jpg",
      alt: "Jiangsu Third Prize certificate for FinalEcho at the 20th China Creative Challenges Contest",
      width: 1241,
      height: 1754,
    },
  },
  {
    id: "china-creative-national-third-a-glimpse-of-ming",
    competition: {
      en: "China Creative Challenges Contest — Baidu AIGC Future Creation",
      zh: "中国好创意暨全国数字艺术设计大赛·百度AIGC未来创作专项大赛",
    },
    award: { en: "National Finals Third Prize", zh: "全国总决赛三等奖" },
    project: { en: "A Glimpse of Ming", zh: "见大明" },
    date: "2026-04-28",
    year: 2026,
    image: {
      src: "/awards/2026-china-creative-national-third-a-glimpse-of-ming.jpg",
      alt: "National Finals Third Prize certificate for A Glimpse of Ming at the China Creative Challenges Contest Baidu AIGC Future Creation competition",
      width: 1241,
      height: 1754,
    },
  },
  {
    id: "milan-national-a-glimpse-of-ming",
    competition: {
      en: "China Collegiate Design Competition & Exhibition",
      zh: "米兰设计周中国高校设计学科师生优秀作品展",
    },
    award: { en: "National Second Prize", zh: "全国决赛二等奖" },
    project: { en: "A Glimpse of Ming", zh: "见大明" },
    date: "2026-06",
    year: 2026,
    image: {
      src: "/awards/2026-milan-national-second-a-glimpse-of-ming.png",
      alt: "National Second Prize certificate for A Glimpse of Ming at the 2026 China Collegiate Design Competition and Exhibition",
      width: 2480,
      height: 3474,
    },
  },
  {
    id: "milan-jiangsu-a-glimpse-of-ming",
    competition: {
      en: "China Collegiate Design Competition & Exhibition",
      zh: "米兰设计周中国高校设计学科师生优秀作品展",
    },
    award: { en: "Jiangsu First Prize", zh: "江苏赛区一等奖" },
    project: { en: "A Glimpse of Ming", zh: "见大明" },
    date: "2026-06",
    year: 2026,
    image: {
      src: "/awards/2026-milan-jiangsu-first-a-glimpse-of-ming.png",
      alt: "Jiangsu First Prize certificate for A Glimpse of Ming at the 2026 China Collegiate Design Competition and Exhibition",
      width: 2480,
      height: 3474,
    },
  },
  {
    id: "k-design-winner-xiyouji",
    competition: { en: "K-Design Award", zh: "K-Design设计奖" },
    award: { en: "Winner", zh: "优胜奖" },
    project: { en: "XIYOUJI", zh: "锡游记" },
    date: "2024",
    year: 2024,
    image: {
      src: "/awards/2024-k-design-winner-xiyouji.jpg",
      alt: "Winner certificate for XIYOUJI at the 2024 K-Design Award",
      width: 2481,
      height: 3508,
    },
  },
  {
    id: "arc-bronze-xiyouji",
    competition: {
      en: "Netherlands ARC Design Competition",
      zh: "荷兰ARC设计大赛",
    },
    award: { en: "Bronze Award", zh: "铜奖" },
    project: { en: "XIYOUJI", zh: "锡游记" },
    date: "2024-08",
    year: 2024,
    image: {
      src: "/awards/2024-arc-bronze-xiyouji.jpg",
      alt: "Bronze Award certificate for XIYOUJI at the 2024 Netherlands ARC Design Competition",
      width: 1280,
      height: 1800,
    },
  },
  {
    id: "sgadc-bronze-xiyouji",
    competition: {
      en: "Singapore Art Design Competition",
      zh: "新加坡艺术设计大赛",
    },
    award: { en: "Bronze Award", zh: "铜奖" },
    project: { en: "XIYOUJI", zh: "锡游记" },
    date: "2024-08-15",
    year: 2024,
    image: {
      src: "/awards/2024-sgadc-bronze-xiyouji.jpg",
      alt: "Bronze Award certificate for XIYOUJI at the 2024 Singapore Art Design Competition",
      width: 1280,
      height: 1811,
    },
  },
  {
    id: "g-cross-bronze-fire-locator",
    competition: { en: "G CROSS Award", zh: "G CROSS设计奖" },
    award: { en: "Finals Bronze", zh: "决赛铜奖" },
    project: {
      en: "FIRE LOCATOR — Intelligent Fire Positioning System",
      zh: "FIRE LOCATOR——智能火灾定位系统",
    },
    date: "2024-04",
    year: 2024,
    image: {
      src: "/awards/2024-g-cross-finals-bronze-fire-locator.jpg",
      alt: "Finals Bronze certificate for Fire Locator at the 2024 G CROSS Award",
      width: 2000,
      height: 2810,
    },
  },
  {
    id: "roca-bronze-xiyouji",
    competition: { en: "Premio ROCA", zh: "西班牙ROCA艺术奖" },
    award: { en: "Bronze Award", zh: "铜奖" },
    project: { en: "XIYOUJI", zh: "锡游记" },
    date: "2024-05",
    year: 2024,
    image: {
      src: "/awards/2024-roca-bronze-xiyouji.jpg",
      alt: "Bronze Award certificate for XIYOUJI at the 2024 Premio ROCA",
      width: 2116,
      height: 3017,
    },
  },
  {
    id: "huaxia-bronze-xiyouji",
    competition: {
      en: "Huaxia Award Cultural Art Design Competition",
      zh: "“华夏奖”文化艺术设计大赛",
    },
    award: { en: "Bronze Award", zh: "铜奖" },
    project: { en: "XIYOUJI", zh: "锡游记" },
    date: "2024-06",
    year: 2024,
    image: {
      src: "/awards/2024-huaxia-bronze-xiyouji.jpg",
      alt: "Bronze Award certificate for XIYOUJI at the 2024 Huaxia Award Cultural Art Design Competition",
      width: 1804,
      height: 2558,
    },
  },
  {
    id: "cultural-art-first-xiyouji",
    competition: {
      en: "Chinese College Cultural Art Design Award",
      zh: "中国大学生文化创意设计大赛（两岸高校艺术展）",
    },
    award: { en: "First Prize", zh: "一等奖" },
    project: { en: "XIYOUJI", zh: "锡游记" },
    date: "2024",
    year: 2024,
    image: {
      src: "/awards/2024-cultural-art-first-xiyouji.jpg",
      alt: "First Prize certificate for XIYOUJI at the 2024 Chinese College Cultural Art Design Award",
      width: 1280,
      height: 1811,
    },
  },
  {
    id: "lanqiao-national-first-xiyouji",
    competition: {
      en: "15th Lanqiao Cup Visual Art Design Competition",
      zh: "第十五届蓝桥杯全国软件和信息技术专业人才大赛视觉艺术设计赛",
    },
    award: { en: "National Final First Prize", zh: "全国总决赛一等奖" },
    project: { en: "XIYOUJI", zh: "锡游记" },
    date: "2024-06-02",
    year: 2024,
    image: {
      src: "/awards/2024-lanqiao-national-first-xiyouji.jpg",
      alt: "National Final First Prize certificate for XIYOUJI at the 15th Lanqiao Cup Visual Art Design Competition",
      width: 2480,
      height: 3508,
    },
  },
  {
    id: "lanqiao-jiangsu-first-xiyouji",
    competition: {
      en: "15th Lanqiao Cup Visual Art Design Competition",
      zh: "第十五届蓝桥杯全国软件和信息技术专业人才大赛视觉艺术设计赛",
    },
    award: { en: "Jiangsu First Prize", zh: "江苏赛区一等奖" },
    project: { en: "XIYOUJI", zh: "锡游记" },
    date: "2024-05-21",
    year: 2024,
    image: {
      src: "/awards/2024-lanqiao-jiangsu-first-xiyouji.jpg",
      alt: "Jiangsu First Prize certificate for XIYOUJI at the 15th Lanqiao Cup Visual Art Design Competition",
      width: 2480,
      height: 3508,
    },
  },
  {
    id: "ncda-jiangsu-first-xiyouji",
    competition: {
      en: "12th National College Digital Art & Design Awards",
      zh: "第十二届未来设计师·全国高校数字艺术设计大赛",
    },
    award: { en: "Jiangsu First Prize", zh: "江苏赛区一等奖" },
    project: { en: "XIYOUJI", zh: "锡游记" },
    date: "2024-08",
    year: 2024,
    image: {
      src: "/awards/2024-ncda-jiangsu-first-xiyouji.jpg",
      alt: "Jiangsu First Prize certificate for XIYOUJI at the 12th National College Digital Art and Design Awards",
      width: 3309,
      height: 4679,
    },
  },
  {
    id: "ncda-jiangsu-second-surbabel",
    competition: {
      en: "12th National College Digital Art & Design Awards",
      zh: "第十二届未来设计师·全国高校数字艺术设计大赛",
    },
    award: { en: "Jiangsu Second Prize", zh: "江苏赛区二等奖" },
    project: { en: "SURBABEL", zh: "SURBABEL——波形冒险类游戏设计" },
    date: "2024-08",
    year: 2024,
    image: {
      src: "/awards/2024-ncda-jiangsu-second-surbabel.jpg",
      alt: "Jiangsu Second Prize certificate for SURBABEL at the 12th National College Digital Art and Design Awards",
      width: 3309,
      height: 4679,
    },
  },
  {
    id: "milan-jiangsu-third-hometown",
    competition: {
      en: "China Collegiate Design Competition & Exhibition",
      zh: "米兰设计周中国高校设计学科师生优秀作品展",
    },
    award: { en: "Jiangsu Third Prize", zh: "江苏赛区三等奖" },
    project: { en: "Hometown", zh: "故乡" },
    date: "2024-05",
    year: 2024,
    image: {
      src: "/awards/2024-milan-jiangsu-third-hometown.jpg",
      alt: "Jiangsu Third Prize certificate for Hometown at the 2024 China Collegiate Design Competition and Exhibition",
      width: 2480,
      height: 3474,
    },
  },
  {
    id: "packaging-merit-xiyouji",
    competition: {
      en: "China Competition of Creative Packaging Design",
      zh: "中国包装创意设计大赛",
    },
    award: { en: "Merit Award", zh: "优秀奖" },
    project: { en: "XIYOUJI", zh: "锡游记" },
    date: "2024-08-25",
    year: 2024,
    image: {
      src: "/awards/2024-packaging-merit-xiyouji.jpg",
      alt: "Merit Award certificate for XIYOUJI at the 2024 China Competition of Creative Packaging Design",
      width: 2480,
      height: 3508,
    },
  },
  {
    id: "energy-national-third",
    competition: {
      en: "17th National College Student Energy Conservation & Emission Reduction Competition",
      zh: "第十七届全国大学生节能减排社会实践与科技竞赛",
    },
    award: { en: "National Third Prize", zh: "全国三等奖" },
    project: {
      en: "Towards a Carbon-Neutral Circular Farm",
      zh: "至净，无止境——以低碳生态循环农场开拓纯绿色农作物之路",
    },
    date: "2024-08",
    year: 2024,
    image: {
      src: "/awards/2024-energy-conservation-national-third.jpg",
      alt: "National Third Prize certificate at the 17th National College Student Energy Conservation and Emission Reduction Competition",
      width: 1488,
      height: 2145,
    },
  },
  {
    id: "energy-jiangnan-third",
    competition: {
      en: "Jiangnan University Energy Conservation & Emission Reduction Selection",
      zh: "2024年大学生节能减排社会实践与科技竞赛江南大学选拔赛",
    },
    award: { en: "Third Prize", zh: "三等奖" },
    project: {
      en: "Towards a Carbon-Neutral Circular Farm",
      zh: "至净，无止境——以低碳生态循环农场开拓纯绿色农作物之路",
    },
    date: "2024-05",
    year: 2024,
    image: {
      src: "/awards/2024-energy-conservation-jiangnan-third.jpg",
      alt: "Third Prize certificate at the 2024 Jiangnan University Energy Conservation and Emission Reduction Selection",
      width: 1280,
      height: 1633,
    },
  },
  {
    id: "english-translation-provincial-first",
    competition: {
      en: "National English Translation Competition for College Students",
      zh: "全国大学生英语翻译大赛",
    },
    award: { en: "Provincial First Prize", zh: "大学英语组省级一等奖" },
    date: "2022-12-30",
    year: 2022,
    image: {
      src: "/awards/2022-english-translation-provincial-first.jpg",
      alt: "Provincial First Prize certificate at the 2022 National English Translation Competition for College Students",
      width: 2121,
      height: 2983,
    },
  },
];

/**
 * Landscape certificates follow the portrait archive in a dedicated four-column
 * grid. They use the same metadata contract so search and future localisation
 * remain consistent across both orientations.
 */
export const landscapeAwards: readonly AwardItem[] = [
  {
    id: "national-youth-cup-first-xiyouji",
    competition: {
      en: "National Youth Cup Art & Design Exhibition",
      zh: "国青杯艺术设计作品展评",
    },
    award: { en: "First Prize", zh: "一等奖" },
    project: { en: "XIYOUJI", zh: "锡游记" },
    date: "2024-06",
    year: 2024,
    image: {
      src: "/awards/2024-national-youth-cup-first-xiyouji.jpg",
      alt: "First Prize certificate for XIYOUJI at the 2024 National Youth Cup Art and Design Exhibition",
      width: 3072,
      height: 2201,
    },
  },
  {
    id: "jiangnan-internet-plus-third-uacg-tourism",
    competition: {
      en: "9th Jiangnan University Internet+ Innovation & Entrepreneurship Competition",
      zh: "第九届江南大学“互联网+”大学生创新创业大赛",
    },
    award: { en: "Third Prize", zh: "三等奖" },
    project: {
      en: "UACG Culture for Urban Cultural Tourism",
      zh: "文旅融合背景下UACG亚文化助力城市文旅高质量发展可行性研究——基于无锡的分析",
    },
    date: "2023-11",
    year: 2023,
    image: {
      src: "/awards/2023-jiangnan-internet-plus-third-uacg-tourism.jpg",
      alt: "Third Prize certificate at the 9th Jiangnan University Internet Plus Innovation and Entrepreneurship Competition",
      width: 932,
      height: 720,
    },
  },
  {
    id: "computing-design-national-second-zunsheng",
    competition: {
      en: "16th Chinese Collegiate Computing Competition",
      zh: "2023年（第16届）中国大学生计算机设计大赛",
    },
    award: { en: "National Second Prize", zh: "二等奖" },
    project: { en: "Zunsheng", zh: "遵生" },
    date: "2023-08",
    year: 2023,
    image: {
      src: "/awards/2023-computing-design-national-second-zunsheng.jpg",
      alt: "National Second Prize certificate for Zunsheng at the 16th Chinese Collegiate Computing Competition",
      width: 1152,
      height: 818,
    },
  },
  {
    id: "computing-design-jiangsu-third-zunsheng",
    competition: {
      en: "10th Jiangsu Collegiate Computing Competition",
      zh: "2023年（第十届）江苏省大学生计算机设计大赛",
    },
    award: { en: "Jiangsu Third Prize", zh: "江苏省级赛三等奖" },
    project: { en: "Zunsheng", zh: "遵生" },
    date: "2023-05",
    year: 2023,
    image: {
      src: "/awards/2023-computing-design-jiangsu-third-zunsheng.jpg",
      alt: "Jiangsu Third Prize certificate for Zunsheng at the 10th Jiangsu Collegiate Computing Competition",
      width: 2951,
      height: 2057,
    },
  },
  {
    id: "fa-shortlisted-hometown",
    competition: {
      en: "FA International Frontier Innovation Design Competition",
      zh: "FA国际前沿创新艺术设计大赛（中国赛区）",
    },
    award: { en: "Shortlisted Award", zh: "入选奖" },
    project: { en: "Hometown", zh: "故乡" },
    date: "2024-06",
    year: 2024,
    image: {
      src: "/awards/2024-fa-shortlisted-hometown.jpg",
      alt: "Shortlisted Award certificate for Hometown at the 2024 FA International Frontier Innovation Design Competition",
      width: 1654,
      height: 1181,
    },
  },
  {
    id: "fa-bronze-drinking-games",
    competition: {
      en: "FA International Frontier Innovation Design Competition",
      zh: "FA国际前沿创新艺术设计大赛（中国赛区）",
    },
    award: { en: "Bronze Award", zh: "铜奖" },
    project: {
      en: "Millennia of Drinking Games: Information Visualization",
      zh: "行酒令千年：信息可视化",
    },
    date: "2024-06",
    year: 2024,
    image: {
      src: "/awards/2024-fa-bronze-drinking-games.jpg",
      alt: "Bronze Award certificate for Millennia of Drinking Games at the 2024 FA International Frontier Innovation Design Competition",
      width: 1654,
      height: 1181,
    },
  },
  {
    id: "fa-silver-fire-locator",
    competition: {
      en: "FA International Frontier Innovation Design Competition",
      zh: "FA国际前沿创新艺术设计大赛（中国赛区）",
    },
    award: { en: "Silver Award", zh: "银奖" },
    project: { en: "Fire Locator", zh: "Fire Locator" },
    date: "2024-06",
    year: 2024,
    image: {
      src: "/awards/2024-fa-silver-fire-locator.jpg",
      alt: "Silver Award certificate for Fire Locator at the 2024 FA International Frontier Innovation Design Competition",
      width: 1654,
      height: 1181,
    },
  },
  {
    id: "icad-bronze-xiyouji",
    competition: {
      en: "4th ICAD International Contemporary Youth Art Design Competition",
      zh: "第四届ICAD国际当代青年美术设计大赛",
    },
    award: { en: "Bronze Award", zh: "铜奖" },
    project: { en: "XIYOUJI", zh: "锡游记——无锡民俗主题桌游文创设计" },
    date: "2024-05",
    year: 2024,
    image: {
      src: "/awards/2024-icad-bronze-xiyouji.jpg",
      alt: "Bronze Award certificate for XIYOUJI at the 4th ICAD International Contemporary Youth Art Design Competition",
      width: 1654,
      height: 945,
    },
  },
];

export const awards: readonly AwardItem[] = [
  ...portraitAwards,
  ...landscapeAwards,
];
