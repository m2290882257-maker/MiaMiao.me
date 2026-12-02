export type TravelPlace = {
  id: string;
  title: string;
  country: string;
  countryCode: string;
  date: string;
  image: string;
  tag?: string;
  position?: string;
};

export const upcomingPlaces: TravelPlace[] = [
  { id: "hokkaido", title: "Hokkaido", country: "Japan", countryCode: "JP", date: "December 2026", image: "/travel/upcoming/hokkaido.jpg", tag: "Winter" },
  { id: "tokyo", title: "Tokyo", country: "Japan", countryCode: "JP", date: "December 2026", image: "/travel/upcoming/tokyo.jpg", tag: "City break" },
  { id: "kyoto", title: "Kyoto", country: "Japan", countryCode: "JP", date: "December 2026", image: "/travel/upcoming/kyoto.jpg", tag: "Gardens" },
  { id: "osaka", title: "Osaka", country: "Japan", countryCode: "JP", date: "December 2026", image: "/travel/upcoming/osaka.jpg", tag: "Street food" },
];

export const visitedPlaces: TravelPlace[] = [
  { id: "zhuhai", title: "Zhuhai", country: "China", countryCode: "CN", date: "December 2026", image: "/travel/visited/zhuhai.jpg", tag: "Coast" },
  { id: "hong-kong", title: "Hong Kong", country: "Hong Kong", countryCode: "HK", date: "November 2026", image: "/travel/visited/hong-kong.jpg" },
  { id: "macau", title: "Macau", country: "Macau", countryCode: "MO", date: "November 2026", image: "/travel/visited/macau.jpg" },
  { id: "sentosa", title: "Sentosa Island", country: "Singapore", countryCode: "SG", date: "October 2026", image: "/travel/visited/sentosa.jpg", tag: "Island" },
  { id: "shanghai", title: "Shanghai", country: "China", countryCode: "CN", date: "September 2026", image: "/travel/visited/shanghai.jpg", position: "50% 56%" },
  { id: "hangzhou", title: "Hangzhou", country: "China", countryCode: "CN", date: "August 2026", image: "/travel/visited/hangzhou.png" },
  { id: "suzhou", title: "Suzhou", country: "China", countryCode: "CN", date: "July 2026", image: "/travel/visited/suzhou.jpg" },
  { id: "nanjing", title: "Nanjing", country: "China", countryCode: "CN", date: "June 2026", image: "/travel/visited/nanjing.jpg" },
  { id: "yangzhou", title: "Yangzhou", country: "China", countryCode: "CN", date: "May 2026", image: "/travel/visited/yangzhou.jpg" },
  { id: "zhenjiang", title: "Zhenjiang", country: "China", countryCode: "CN", date: "April 2026", image: "/travel/visited/zhenjiang.jpg" },
  { id: "ningbo", title: "Ningbo", country: "China", countryCode: "CN", date: "March 2026", image: "/travel/visited/ningbo.jpg" },
  { id: "shaoxing", title: "Shaoxing", country: "China", countryCode: "CN", date: "February 2026", image: "/travel/visited/shaoxing.jpeg" },
  { id: "taizhou", title: "Taizhou", country: "China", countryCode: "CN", date: "January 2026", image: "/travel/visited/taizhou.jpg" },
  { id: "wenzhou", title: "Wenzhou", country: "China", countryCode: "CN", date: "December 2025", image: "/travel/visited/wenzhou.jpg" },
  { id: "quanzhou", title: "Quanzhou", country: "China", countryCode: "CN", date: "November 2025", image: "/travel/visited/quanzhou.jpg" },
  { id: "zhangzhou", title: "Zhangzhou", country: "China", countryCode: "CN", date: "October 2025", image: "/travel/visited/zhangzhou.jpg" },
  { id: "chuxi-tulou", title: "Chuxi Tulou", country: "China", countryCode: "CN", date: "September 2025", image: "/travel/visited/chuxi-tulou.jpg", tag: "Heritage" },
  { id: "beihai", title: "Beihai", country: "China", countryCode: "CN", date: "August 2025", image: "/travel/visited/beihai.jpg", tag: "Coast" },
  { id: "liuzhou", title: "Liuzhou", country: "China", countryCode: "CN", date: "July 2025", image: "/travel/visited/liuzhou.jpg" },
  { id: "dali", title: "Dali", country: "China", countryCode: "CN", date: "June 2025", image: "/travel/visited/dali.jpg" },
  { id: "lijiang", title: "Lijiang", country: "China", countryCode: "CN", date: "May 2025", image: "/travel/visited/lijiang.jpg" },
  { id: "kunming", title: "Kunming", country: "China", countryCode: "CN", date: "April 2025", image: "/travel/visited/kunming.jpg" },
  { id: "puer", title: "Pu’er", country: "China", countryCode: "CN", date: "March 2025", image: "/travel/visited/puer.jpg" },
  { id: "libo", title: "Libo", country: "China", countryCode: "CN", date: "February 2025", image: "/travel/visited/libo.jpg" },
  { id: "guiyang", title: "Guiyang", country: "China", countryCode: "CN", date: "January 2025", image: "/travel/visited/guiyang.jpg" },
  { id: "chongqing", title: "Chongqing", country: "China", countryCode: "CN", date: "December 2024", image: "/travel/visited/chongqing.jpg" },
  { id: "changsha", title: "Changsha", country: "China", countryCode: "CN", date: "November 2024", image: "/travel/visited/changsha.jpg" },
  { id: "beijing", title: "Beijing", country: "China", countryCode: "CN", date: "October 2024", image: "/travel/visited/beijing.jpg" },
  { id: "hohhot", title: "Hohhot", country: "China", countryCode: "CN", date: "September 2024", image: "/travel/visited/hohhot.jpg" },
  { id: "baotou", title: "Baotou", country: "China", countryCode: "CN", date: "August 2024", image: "/travel/visited/baotou.jpg" },
  { id: "bayannur", title: "Bayannur", country: "China", countryCode: "CN", date: "July 2024", image: "/travel/visited/bayannur.jpg" },
  { id: "ordos", title: "Ordos", country: "China", countryCode: "CN", date: "June 2024", image: "/travel/visited/ordos.jpg" },
  { id: "ulanqab", title: "Ulanqab", country: "China", countryCode: "CN", date: "October 2023", image: "/travel/visited/ulanqab.jpg", tag: "Road trip" },
  { id: "lanzhou", title: "Lanzhou", country: "China", countryCode: "CN", date: "September 2023", image: "/travel/visited/lanzhou.jpg" },
  { id: "zhangye", title: "Zhangye", country: "China", countryCode: "CN", date: "August 2023", image: "/travel/visited/zhangye.jpg", tag: "Road trip" },
  { id: "jiayuguan", title: "Jiayuguan", country: "China", countryCode: "CN", date: "July 2023", image: "/travel/visited/jiayuguan.jpg", tag: "Road trip" },
];

export const travelPlaces = [...upcomingPlaces, ...visitedPlaces];
