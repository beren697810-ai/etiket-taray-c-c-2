export type ProductCategory =
  | "Gazlı İçecekler"
  | "Soğuk Çaylar"
  | "Meyve Suları & Meyveli"
  | "Süt & Süt Bazlı"
  | "Maden Suyu & Aromalı";

export type VerificationStatus =
  | "Etiketten Doğrulandı"
  | "Ambalaj Kontrolü Gerekli";

export interface NutritionMetric {
  label: string;
  value: string;
}

export interface BeverageProduct {
  id: string;
  barcode: string;
  name: string;
  brand: string;
  category: ProductCategory;
  verificationStatus: VerificationStatus;
  verificationNote?: string;
  variantNote?: string;
  servingLabel: string;
  nutrition: NutritionMetric[];
  ingredients: string[];
  eCodes: string[];
  allergens: string[];
  precautions: string[];
  quickQuestions: string[];
}

export type ECodeGroup =
  | "Tatlandırıcılar"
  | "Asitlik Düzenleyiciler"
  | "Koruyucular"
  | "Renklendiriciler"
  | "Kıvam & Stabilizörler"
  | "Emülgatör & Diğer";

export type TrafficLightLevel = "green" | "yellow" | "red";

export interface TrafficLightMeta {
  level: TrafficLightLevel;
  colorName: string;
  badgeLabel: string;
  shortDesc: string;
  dotHex: string;
  bgHex: string;
  borderClass: string;
  textClass: string;
  bgClass: string;
  dotClass: string;
}

export const TRAFFIC_LIGHT_META: Record<TrafficLightLevel, TrafficLightMeta> = {
  green: {
    level: "green",
    colorName: "Yeşil",
    badgeLabel: "Genel Güvenli",
    shortDesc:
      "İzin verilen düzeylerde genel tüketimde güvenli kabul edilen ve yaygın özel uyarı gerektirmeyen bileşenler.",
    dotHex: "#10B981",
    bgHex: "#ECFDF5",
    bgClass: "bg-[#ECFDF5]",
    borderClass: "border-emerald-200/90",
    textClass: "text-emerald-900",
    dotClass: "bg-[#10B981]",
  },
  yellow: {
    level: "yellow",
    colorName: "Sarı",
    badgeLabel: "Miktar / Hassasiyet Notu",
    shortDesc:
      "Yasal sınırlar içinde güvenli olup aşırı tüketimde mide/diş hassasiyeti yaratabilen veya belirli grupların ölçülü tüketmesi gereken öğeler.",
    dotHex: "#F59E0B",
    bgHex: "#FFFBEB",
    bgClass: "bg-[#FFFBEB]",
    borderClass: "border-amber-200/90",
    textClass: "text-amber-900",
    dotClass: "bg-[#F59E0B]",
  },
  red: {
    level: "red",
    colorName: "Kırmızı",
    badgeLabel: "Özel Dikkat",
    shortDesc:
      "Özel sağlık/alerjen uyarısı (PKU, sülfit, böbrek/fosfat, gut), yüksek ilave şeker (>8 g/100 mL) veya ambalaj kontrolü gerektiren öğeler.",
    dotHex: "#EF4444",
    bgHex: "#FEF2F2",
    bgClass: "bg-[#FEF2F2]",
    borderClass: "border-rose-200/90",
    textClass: "text-rose-900",
    dotClass: "bg-[#EF4444]",
  },
};

export interface ECodeInfo {
  code: string;
  name: string;
  group: ECodeGroup;
  trafficLight: TrafficLightLevel;
  trafficLightReason: string;
  whatItDoes: string;
  nutritionalImpact: string;
  whatToWatchOutFor: string;
  comparisonNote?: string;
}

export interface RegulatorySource {
  title: string;
  issuer: string;
  description: string;
}

export const CATEGORIES: Array<"Tümü" | ProductCategory> = [
  "Tümü",
  "Gazlı İçecekler",
  "Soğuk Çaylar",
  "Meyve Suları & Meyveli",
  "Süt & Süt Bazlı",
  "Maden Suyu & Aromalı",
];

export const REGULATORY_SOURCES: RegulatorySource[] = [
  {
    title: "Türk Gıda Kodeksi Gıda Katkı Maddeleri Yönetmeliği",
    issuer: "T.C. Tarım ve Orman Bakanlığı",
    description:
      "Türkiye'de gıda ve içeceklerde izin verilen E-kodlarının kullanım koşullarını, azami limitlerini ve etiketleme kurallarını belirler.",
  },
  {
    title: "Katkı Maddeleri Yönetmeliği ve Etiketleme Rehberi",
    issuer: "T.C. Tarım ve Orman Bakanlığı",
    description:
      "Alerjen bildirimleri, kafein ve fenilalanin gibi özel uyarıların ambalaj üzerinde nasıl yer alması gerektiğini düzenler.",
  },
  {
    title: "Gıda Katkı Maddelerinin Kullanım Koşulları (EC 1333/2008)",
    issuer: "Avrupa Birliği / EFSA Değerlendirmeleri",
    description:
      "E-kodlu katkı maddelerinin bilimsel güvenlik değerlendirmelerini, kabul edilebilir günlük alım miktarlarını (ADI) ve güncel kullanım koşullarını kapsar.",
  },
];

export const E_CODE_DICTIONARY: Record<string, ECodeInfo> = {
  E100: {
    code: "E100",
    name: "Kurkumin",
    group: "Renklendiriciler",
    trafficLight: "green",
    trafficLightReason:
      "Zerdeçal kaynaklı doğal renk vericidir; izin verilen düzeylerde genel tüketimde güvenli kabul edilir.",
    whatItDoes:
      "Zerdeçal bitkisinden elde edilen doğal sarı-turuncu renk vericidir; ürüne sıcak bir renk tonu kazandırır.",
    nutritionalImpact:
      "Renk verme amacıyla çok küçük miktarlarda kullanıldığı için anlamlı bir besin veya kalori katkısı sağlamaz.",
    whatToWatchOutFor:
      "Gıdalardaki standart kullanım düzeylerinde genel olarak iyi tolere edilir; aşırı takviye dozlarıyla karıştırılmamalıdır.",
  },
  E101: {
    code: "E101",
    name: "Riboflavin (B2 Vitamini)",
    group: "Renklendiriciler",
    trafficLight: "green",
    trafficLightReason:
      "Suda çözünen B2 vitaminidir; standart gıda düzeylerinde genel tüketimde güvenlidir.",
    whatItDoes:
      "Gıdalara sarı renk vermek veya ürünü B2 vitamini yönünden zenginleştirmek için kullanılan B2 vitaminidir.",
    nutritionalImpact:
      "Suda çözünen B2 vitaminidir; enerji metabolizmasında rol oynar. Renklendirici olarak eklendiğinde miktarı düşüktür.",
    whatToWatchOutFor:
      "Fazlası idrarla atılır ve idrar rengini geçici olarak parlak sarıya çevirebilir; standart gıda kullanımında özel bir risk bildirilmez.",
  },
  E133: {
    code: "E133",
    name: "Brillant Blue FCF (Parlak Mavi)",
    group: "Renklendiriciler",
    trafficLight: "yellow",
    trafficLightReason:
      "Yasal sınırlar içinde güvenli olsa da sentetik renklendirici olduğu için özellikle çocuklarda sık tüketim yerine ölçülü kullanım önerilir.",
    whatItDoes:
      "Spor içecekleri, şekerlemeler ve tatlılara parlak mavi renk veren sentetik gıda boyasıdır.",
    nutritionalImpact:
      "Tamamen görsel renk amacıyla kullanılır; besin değeri, vitamin veya enerji katkısı yoktur.",
    whatToWatchOutFor:
      "İzin verilen limitler dahilinde kullanılır; ancak yapay renklendirici hassasiyeti olanlar veya çocuklar için renkli/aromalı içecekleri sık tüketmek yerine sade seçeneklerle dengelemek iyi olur.",
  },
  E150d: {
    code: "E150d",
    name: "Sülfit Amonyak Karamel",
    group: "Renklendiriciler",
    trafficLight: "yellow",
    trafficLightReason:
      "İzin verilen düzeylerde güvenlidir; ancak üretim sürecinden gelen sülfit hassasiyeti ve sık kola tüketimi nedeniyle ölçülü tüketilmelidir.",
    whatItDoes:
      "Kola gibi içeceklere karakteristik koyu kahverengi rengini ve hafif karamelize tonunu veren renklendiricidir.",
    nutritionalImpact:
      "Besleyici bir katkı sunmaz; yalnızca renk standardizasyonu amacıyla teknolojik görev üstlenir.",
    whatToWatchOutFor:
      "İzin verilen miktarlarda güvenle kullanılsa da sülfit hassasiyeti olanlar ve sık kola tüketenler toplam günlük tüketimi ölçülü tutmalıdır.",
  },
  E160a: {
    code: "E160a",
    name: "Karotenler (Beta-Karoten)",
    group: "Renklendiriciler",
    trafficLight: "green",
    trafficLightReason:
      "Bitkilerde doğal olarak bulunan karotenoid pigmentidir; gıdalardaki düzeylerde genel tüketimde güvenlidir.",
    whatItDoes:
      "Havuç gibi bitkilerde doğal olarak bulunan, içeceklere sarı ve turuncu renk tonu veren pigmenttir.",
    nutritionalImpact:
      "Vücutta A vitamininin öncül maddesi olsa da içeceklerdeki kullanım miktarı çok az olduğu için temel amacı renklendirmedir.",
    whatToWatchOutFor:
      "Gıdalardaki düzeylerde güvenlidir; yoğun beta-karoten takviyeleriyle aynı şekilde değerlendirilmemelidir.",
  },
  E160e: {
    code: "E160e",
    name: "Beta-apo-8'-karotenal",
    group: "Renklendiriciler",
    trafficLight: "yellow",
    trafficLightReason:
      "Yasal limitler dahilinde güvenlidir; renkli ve aromalı içeceklerde günlük toplam alım dengesini gözetmek için ölçülü tüketim notu taşır.",
    whatItDoes:
      "Karotenoid grubundan turuncu-kırmızı renk vericidir; özellikle narenciye aromalı içeceklerde doğal meyve rengini destekler.",
    nutritionalImpact:
      "Teknolojik renk verici olarak az miktarda kullanılır; belirgin bir besin katkısı sağlamaz.",
    whatToWatchOutFor:
      "Yasal limitler içinde kullanılır; renkli aromalı içeceklerin düzenli tüketiminde genel şeker ve asit dengesine dikkat etmek yeterlidir.",
  },
  E163: {
    code: "E163",
    name: "Antosiyaninler",
    group: "Renklendiriciler",
    trafficLight: "green",
    trafficLightReason:
      "Üzüm ve kırmızı meyvelerde doğal bulunan bitkisel pigmenttir; genel tüketimde güvenli kabul edilir.",
    whatItDoes:
      "Üzüm, mor havuç ve kırmızı meyvelerde doğal olarak bulunan, kırmızı-mor renk veren bitkisel pigmentlerdir.",
    nutritionalImpact:
      "Doğal kaynaklı renk verici olarak az miktarda eklenir; ürünün toplam besin değerini değiştirmez.",
    whatToWatchOutFor:
      "Bitkisel kökenli olduğu için genel olarak güvenlidir; üretim kaynağında sülfit kullanılıp kullanılmadığı alerjen hassasiyeti olanlar için etiketten kontrol edilebilir.",
  },
  E200: {
    code: "E200",
    name: "Sorbik Asit",
    group: "Koruyucular",
    trafficLight: "yellow",
    trafficLightReason:
      "Yasal limitlerde güvenli bir koruyucudur; çok nadir kişisel koruyucu hassasiyeti olabileceği için ölçülü tüketim notu verilir.",
    whatItDoes:
      "Küf ve maya oluşumunu engelleyerek ürünün raf ömrü boyunca taze ve güvenli kalmasına yardımcı olan koruyucudur.",
    nutritionalImpact:
      "Besin değeri katmaz; ürünün mikrobiyolojik olarak bozulmasını önleyen teknolojik bir bileşendir.",
    whatToWatchOutFor:
      "Yasal limitlerde yaygın ve güvenli kullanılır; çok nadir durumlarda hassas kişilerde hafif cilt veya mide hassasiyeti yapabilir.",
    comparisonNote:
      "E200 (sorbik asit) ile E202 (potasyum sorbat) aynı koruyucu ailedendir; E202 suda daha kolay çözündüğü için içeceklerde sık tercih edilir.",
  },
  E202: {
    code: "E202",
    name: "Potasyum Sorbat",
    group: "Koruyucular",
    trafficLight: "yellow",
    trafficLightReason:
      "İzin verilen dozlarda güvenli bir koruyucudur; kişisel hassasiyeti olanların aşırı tüketimden kaçınması için miktar notu taşır.",
    whatItDoes:
      "Sorbik asidin potasyum tuzudur; içeceklerde ve gıdalarda küf ve maya üremesini durdurarak bozulmayı önler.",
    nutritionalImpact:
      "Çok düşük miktarda kullanıldığı için potasyum veya kalori açısından anlamlı bir besinsel etkisi yoktur.",
    whatToWatchOutFor:
      "İzin verilen dozlarda güvenli kabul edilir. Çok yüksek tüketimden kaçınmak ve kişisel koruyucu hassasiyeti olanların etiketi incelemesi yeterlidir.",
    comparisonNote:
      "E202 vs E200: Her ikisi de aynı sorbat koruyucu etkisini sağlar. E200 saf sorbik asit formudur, E202 ise potasyum tuzu olduğu için sıvı içeceklerde daha kolay çözünür.",
  },
  E211: {
    code: "E211",
    name: "Sodyum Benzoat",
    group: "Koruyucular",
    trafficLight: "yellow",
    trafficLightReason:
      "Yasal sınırlarda kullanılsa da hassas bünyeler ve çocuklarda sık tüketilmemesi önerilen koruyucudur.",
    whatItDoes:
      "Asitli içeceklerde bakteri, maya ve küf gelişimini önleyerek ürünün raf ömrünü koruyan koruyucudur.",
    nutritionalImpact:
      "Besleyici değeri yoktur; çok küçük miktarda kullanıldığı için sodyum alımına katkısı düşüktür.",
    whatToWatchOutFor:
      "Asidik içeceklerde yüksek miktarda C vitamini (E300) ile birlikte uzun süre sıcak ortamda beklediğinde istenmeyen bileşikler oluşabileceği için formülasyonlar denetlenir; hassas bünyeli kişiler ve çocuklar için sık tüketilmemesi önerilir.",
  },
  E223: {
    code: "E223",
    name: "Sodyum Metabisülfit",
    group: "Koruyucular",
    trafficLight: "red",
    trafficLightReason:
      "Sülfit grubundandır; sülfit duyarlılığı veya astımı olan kişilerde solunum ve alerji belirtilerini tetikleyebildiği için özel dikkat gerektirir.",
    whatItDoes:
      "Gıdalarda kararmayı, oksidasyonu ve mikroorganizma üremesini önleyen güçlü bir koruyucu ve antioksidandır.",
    nutritionalImpact:
      "Besinsel bir fayda eklemez; yalnızca teknolojik koruma amacıyla kullanılır.",
    whatToWatchOutFor:
      "Sülfit grubu bir maddedir. Özellikle astım hastaları ve sülfit hassasiyeti olan kişilerde nefes darlığı veya alerjik reaksiyon tetikleyebildiği için etikette özel olarak dikkat edilmelidir.",
  },
  E296: {
    code: "E296",
    name: "Malik Asit",
    group: "Asitlik Düzenleyiciler",
    trafficLight: "yellow",
    trafficLightReason:
      "Doğal meyvelerde de bulunan güvenli bir asittir; ancak asitli içeceklerin sık tüketimi diş minesini etkileyebilir.",
    whatItDoes:
      "Elma başta olmak üzere birçok meyvede doğal olarak bulunan, içeceğe ferah ve meyveye yakın bir ekşilik veren asitlik düzenleyicidir.",
    nutritionalImpact:
      "Vücut metabolizmasının doğal parçası olan bir organik asittir; içeceklerde kalori katkısı ihmal edilebilir düzeydedir.",
    whatToWatchOutFor:
      "Genel olarak güvenlidir. Ancak asidik içeceklerin sık yudumlanması zamanla diş minesini aşındırabileceği için tüketim sonrası su içmek faydalıdır.",
  },
  E300: {
    code: "E300",
    name: "Askorbik Asit (C Vitamini)",
    group: "Asitlik Düzenleyiciler",
    trafficLight: "green",
    trafficLightReason:
      "Gerçek C vitaminidir; gıdalardaki kullanım düzeylerinde genel tüketimde tamamen güvenli kabul edilir.",
    whatItDoes:
      "Hem antioksidan olarak ürünün oksijenle bozulmasını/renk kaybetmesini önler hem de C vitamini desteği sağlar.",
    nutritionalImpact:
      "Gerçek C vitaminidir; bağışıklık ve antioksidan koruma açısından besinsel değer katar (ancak şekerli içeceği tek başına sağlıklı yapmaz).",
    whatToWatchOutFor:
      "Gıdalardaki miktarları son derece güvenlidir; yalnızca aşırı yüksek dozlarda takviye olarak alındığında mide hassasiyeti yaratabilir.",
  },
  E322: {
    code: "E322",
    name: "Lesitin",
    group: "Emülgatör & Diğer",
    trafficLight: "yellow",
    trafficLightReason:
      "Doğal ve güvenli bir emülgatördür; ancak soya veya yumurta kaynaklı olabildiğinden alerjen kontrolü notu taşır.",
    whatItDoes:
      "Yağ ve su gibi normalde birbirine karışmayan maddelerin pürüzsüz bir şekilde bir arada kalmasını sağlayan emülgatördür.",
    nutritionalImpact:
      "Doğal bir fosfolipid kaynağıdır; genellikle soya veya ayçiçeğinden elde edilir ve küçük miktarlarda kullanılır.",
    whatToWatchOutFor:
      "Madde olarak güvenlidir; ancak kaynağı soya veya yumurta olduğunda bu besinlere alerjisi olan kişilerin etikette kaynak bilgisini kontrol etmesi gerekir.",
  },
  E330: {
    code: "E330",
    name: "Sitrik Asit",
    group: "Asitlik Düzenleyiciler",
    trafficLight: "yellow",
    trafficLightReason:
      "Limonda da doğal bulunan güvenli bir asittir; sık asitli içecek tüketiminde diş minesi hassasiyeti nedeniyle ölçülü tüketilmelidir.",
    whatItDoes:
      "Limon ve turunçgillerde doğal olarak bulunan, içeceğe ferah ekşilik veren ve pH dengesini koruyan asitlik düzenleyicidir.",
    nutritionalImpact:
      "Doğal metabolizmada yer alan bir organik asittir; belirgin bir kalori veya besin eklemez.",
    whatToWatchOutFor:
      "Güvenli kabul edilir. En önemli günlük dikkat noktası, tüm asitli içeceklerde olduğu gibi sık tüketimde diş minesini korumaktır.",
  },
  E331: {
    code: "E331",
    name: "Sodyum Sitratlar",
    group: "Asitlik Düzenleyiciler",
    trafficLight: "yellow",
    trafficLightReason:
      "Genel tüketimde güvenlidir; az miktarda sodyum içerdiği için sıkı tuz kısıtlaması olanlara miktar notu eklenir.",
    whatItDoes:
      "Sitrik asidin sodyum tuzudur; içeceğin keskin asitliğini yumuşatır, tadı dengeler ve pH'ı sabit tutar.",
    nutritionalImpact:
      "Küçük miktarda sodyum içerir; temel görevi lezzet ve asitlik dengesini sağlamaktır.",
    whatToWatchOutFor:
      "Genel tüketimde güvenlidir. Çok sıkı sodyum (tuz) kısıtlaması uygulayan kişiler toplam sodyum içeriğini tabloda göz önünde bulundurabilir.",
  },
  E332: {
    code: "E332",
    name: "Potasyum Sitratlar",
    group: "Asitlik Düzenleyiciler",
    trafficLight: "yellow",
    trafficLightReason:
      "Sağlıklı bireylerde güvenlidir; potasyum içerdiği için potasyum kısıtlaması olan böbrek hastalarının dikkat etmesi gerekir.",
    whatItDoes:
      "Asitliği düzenler ve özellikle spor içeceklerinde elektrolit (potasyum) dengesini desteklemeye yardımcı olur.",
    nutritionalImpact:
      "Ürüne az miktarda potasyum minerali katkısı sağlayabilir.",
    whatToWatchOutFor:
      "Sağlıklı bireyler için güvenlidir; ileri düzey böbrek hastalığı veya potasyum kısıtlaması olan kişilerin doktor önerisiyle tüketmesi gerekir.",
  },
  E338: {
    code: "E338",
    name: "Fosforik Asit",
    group: "Asitlik Düzenleyiciler",
    trafficLight: "yellow",
    trafficLightReason:
      "Yasal düzeylerde kullanılsa da sık tüketimi diş minesini aşındırabilir; böbrek/kalsiyum dengesi için ölçülü tüketim önerilir.",
    whatItDoes:
      "Kola tipi içeceklere özgü keskin tadı veren, pH değerini düşürerek ürünün dayanıklılığını destekleyen asitlik düzenleyicidir.",
    nutritionalImpact:
      "İçeceğe fosfor katkısı yapar; ancak beslenme açısından faydalı bir kaynak olarak görülmez.",
    whatToWatchOutFor:
      "Sık tüketildiğinde diş minesini aşındırabilir. Ayrıca böbrek hastalığı olanların ve kemik sağlığı için kalsiyum-fosfor dengesine dikkat edenlerin fazla tüketimden kaçınması önerilir.",
  },
  E407: {
    code: "E407",
    name: "Karragenan",
    group: "Kıvam & Stabilizörler",
    trafficLight: "yellow",
    trafficLightReason:
      "Deniz yosunu kaynaklı kıvam düzenleyicidir; izin verilen oranlarda güvenli olsa da hassas bağırsak yapısında miktar ölçülü tutulabilir.",
    whatItDoes:
      "Kırmızı deniz yosunlarından elde edilen doğal kıvam arttırıcıdır; kakaolu süt veya meyveli kefirde parçacıkların dibe çökmesini önler.",
    nutritionalImpact:
      "Çözünür lif yapısındadır ve koruyucu değildir; çok düşük oranda kıvam ve homojenlik için eklenir.",
    whatToWatchOutFor:
      "Gıdalarda izin verilen oranlarda kullanılır; hassas bağırsak sendromu gibi sindirim hassasiyeti olan bazı kişiler yoğun işlenmiş gıda tüketimini azaltmayı tercih edebilir.",
  },
  E410: {
    code: "E410",
    name: "Keçiboynuzu Gamı (LBG)",
    group: "Kıvam & Stabilizörler",
    trafficLight: "green",
    trafficLightReason:
      "Keçiboynuzu çekirdeğinden elde edilen doğal bitkisel liftir; genel tüketimde güvenli kabul edilir.",
    whatItDoes:
      "Keçiboynuzu çekirdeklerinden elde edilen doğal kıvam arttırıcı ve stabilizördür; içecekte meyve aroması ve dokusunu dengeler.",
    nutritionalImpact:
      "Bitkisel kaynaklı doğal bir polisakkarittir (lif); az kullanıldığı için belirgin kalori katmaz.",
    whatToWatchOutFor:
      "Genel olarak çok güvenli kabul edilir; yüksek miktarlarda hassas kişilerde hafif gaz veya şişkinlik yapabilir.",
  },
  E412: {
    code: "E412",
    name: "Guar Gam",
    group: "Kıvam & Stabilizörler",
    trafficLight: "yellow",
    trafficLightReason:
      "Doğal lif yapılı kıvam arttırıcıdır; yüksek miktarlarda hassas sindirim sistemlerinde şişkinlik yapabildiği için miktar notu taşır.",
    whatItDoes:
      "Guar bitkisinin tohumlarından elde edilen, ürünün kıvamını ve akışkanlığını düzenleyen doğal kıvam arttırıcıdır.",
    nutritionalImpact:
      "Çözünür diyet lifidir; gıdalarda çok az miktarda teknolojik kıvam amaçlı bulunur.",
    whatToWatchOutFor:
      "Normal gıda tüketiminde güvenlidir; aşırı yüksek miktarlarda hassas sindirim sistemlerinde şişkinlik yapabilir.",
  },
  E414: {
    code: "E414",
    name: "Arap Zamkı (Gam Arabik)",
    group: "Kıvam & Stabilizörler",
    trafficLight: "green",
    trafficLightReason:
      "Akasya ağacı reçinesinden elde edilen doğal çözünür liftir; genel tüketimde güvenlidir.",
    whatItDoes:
      "Akasya ağacından elde edilen doğal reçinedir; narenciye yağlarının ve aromaların içecek içinde ayrışmadan dağılmasını sağlar.",
    nutritionalImpact:
      "Doğal çözünür lif yapısındadır; küçük miktarlarda stabilizör olarak görev yapar.",
    whatToWatchOutFor:
      "Güvenli kabul edilen bitkisel bir katkı maddesidir; nadiren çok yüksek dozlarda hafif sindirim hassasiyeti görülebilir.",
  },
  E415: {
    code: "E415",
    name: "Ksantan Gam",
    group: "Kıvam & Stabilizörler",
    trafficLight: "yellow",
    trafficLightReason:
      "Yaygın ve güvenli bir kıvam arttırıcıdır; çok hassas bağırsak yapısında aşırı tüketimde şişkinlik yapabilir.",
    whatItDoes:
      "Sos ve içeceklerin kıvamını koruyan, malzemelerin birbirinden ayrışmasını önleyen yaygın kıvam arttırıcıdır.",
    nutritionalImpact:
      "Sindirilmeyen bir polisakkarittir; enerji katkısı yok denecek kadar azdır.",
    whatToWatchOutFor:
      "Genel tüketimde güvenlidir; çok hassas bağırsak yapısına sahip kişilerde aşırı tüketimde şişkinlik yapabilir.",
  },
  E418: {
    code: "E418",
    name: "Jellan Gam",
    group: "Kıvam & Stabilizörler",
    trafficLight: "green",
    trafficLightReason:
      "Düşük oranlarda kullanılan stabilizördür; genel tüketimde güvenli kabul edilir.",
    whatItDoes:
      "Özellikle kakaolu süt gibi içeceklerde kakao parçacıklarının dibe çökmeden eşit dağılımda kalmasını sağlayan stabilizördür.",
    nutritionalImpact:
      "Koruyucu değildir; bitkisel/fermantasyon kaynaklı bir kıvam düzenleyici olup kalori katmaz.",
    whatToWatchOutFor:
      "Düşük kullanım oranlarında güvenle tüketilir; çok yüksek miktarları dışında belirgin bir yan etki beklenmez.",
  },
  E420: {
    code: "E420",
    name: "Sorbitol",
    group: "Tatlandırıcılar",
    trafficLight: "yellow",
    trafficLightReason:
      "Şeker alkolüdür; yüksek miktarda tüketildiğinde gaz, şişkinlik veya sindirim rahatsızlığı yapabildiği için miktar notu taşır.",
    whatItDoes:
      "Şeker alkolü grubundan bir tatlandırıcı ve nem tutucudur; ürünün kurumasını önler ve hafif tatlılık verir.",
    nutritionalImpact:
      "Sofra şekerine göre daha az kalori içerir ve kan şekerini daha yavaş etkiler.",
    whatToWatchOutFor:
      "Fazla miktarda tüketildiğinde bağırsaklarda su çekerek gaz, şişkinlik veya laksatif (ishal yapıcı) etki gösterebilir.",
  },
  E422: {
    code: "E422",
    name: "Gliserol (Gliserin)",
    group: "Emülgatör & Diğer",
    trafficLight: "yellow",
    trafficLightReason:
      "Standart gıda miktarlarında güvenlidir; çok yüksek miktarda alımı hassas midelerde rahatsızlık yapabileceği için ölçülü tüketim notu taşır.",
    whatItDoes:
      "Gıdalarda nem tutucu, çözücü ve kıvam koruyucu olarak kullanılır; ürünün yumuşak dokusunu muhafaza eder.",
    nutritionalImpact:
      "Çok az miktarda kullanılır; karbonhidrat benzeri hafif bir enerji değerine sahiptir.",
    whatToWatchOutFor:
      "Standart gıda miktarlarında güvenlidir; çok yüksek miktarda alınması hassas kişilerde mide rahatsızlığına yol açabilir.",
  },
  E440: {
    code: "E440",
    name: "Pektin",
    group: "Kıvam & Stabilizörler",
    trafficLight: "green",
    trafficLightReason:
      "Elma ve narenciye kabuğunda doğal bulunan bitkisel liftir; genel tüketimde son derece güvenlidir.",
    whatItDoes:
      "Elma ve narenciye kabuklarında doğal olarak bulunan, yoğurt ve reçel gibi ürünlere jölemsi kıvam veren bitkisel lif maddesidir.",
    nutritionalImpact:
      "Doğal bir çözünür diyet lifidir; sindirim sistemine dost kabul edilir.",
    whatToWatchOutFor:
      "Oldukça güvenli ve doğal bir bileşendir; günlük gıda tüketiminde özel bir kısıtlama gerektirmez.",
  },
  E442: {
    code: "E442",
    name: "Amonyum Fosfatidler",
    group: "Emülgatör & Diğer",
    trafficLight: "green",
    trafficLightReason:
      "Kakao ürünlerinde çok küçük oranlarda kullanılan onaylı emülgatördür; genel tüketimde güvenli kabul edilir.",
    whatItDoes:
      "Çikolata ve kakao bazlı ürünlerde akışkanlığı düzenleyen, soya lesitinine alternatif olarak kullanılabilen emülgatördür.",
    nutritionalImpact:
      "Çok küçük oranlarda teknolojik görev yapar; besleyici bir katkı olarak değerlendirilmez.",
    whatToWatchOutFor:
      "İzin verilen düzeylerde güvenlidir; böbrek hastalığı nedeniyle fosfor kısıtlaması olanların genel fosfor alımını izlemesi yararlıdır.",
  },
  E444: {
    code: "E444",
    name: "Sükroz Asetat İzobutirat (SAIB)",
    group: "Kıvam & Stabilizörler",
    trafficLight: "green",
    trafficLightReason:
      "Narenciye içeceklerinde aromayı homojen tutan onaylı stabilizördür; izin verilen düzeylerde genel tüketimde güvenlidir.",
    whatItDoes:
      "Narenciye aromalı içeceklerde aroma yağlarının şişenin üstünde toplanmasını engelleyerek bulanık/homojen görünümü koruyan stabilizördür.",
    nutritionalImpact:
      "Çok düşük miktarda kullanılır; kalori veya besin katkısı sağlamaz.",
    whatToWatchOutFor:
      "Güvenlik sınırları içinde onaylı bir bileşendir; dengeli sıvı tüketiminde ekstra bir risk oluşturmaz.",
  },
  E445: {
    code: "E445",
    name: "Ağaç Reçinesinin Gliserol Esterleri",
    group: "Kıvam & Stabilizörler",
    trafficLight: "green",
    trafficLightReason:
      "Aroma yağlarını suyla dengeli tutan onaylı stabilizördür; yasal düzeylerde genel tüketimde güvenli kabul edilir.",
    whatItDoes:
      "Meyveli ve aromalı içeceklerde narenciye yağlarının suyla karışık kalmasını sağlayan ağırlık verici stabilizördür.",
    nutritionalImpact:
      "Besin değeri yoktur; yalnızca içeceğin görsel ve tat bütünlüğünü korumaya yardım eder.",
    whatToWatchOutFor:
      "Yasal limitler dahilinde onaylıdır; yüksek miktarda aromalı içecek tüketmek yerine su tüketimini ön planda tutmak genel sağlık için yeterlidir.",
  },
  E450: {
    code: "E450",
    name: "Difosfatlar",
    group: "Emülgatör & Diğer",
    trafficLight: "red",
    trafficLightReason:
      "İnorganik fosfat içerir; böbrek hastalığı olanlar ve fosfor kısıtlaması gereken bireyler için özel dikkat gerektirir.",
    whatItDoes:
      "Hamur işlerinde kabartıcı, et ve süt ürünlerinde ise su tutucu ve doku koruyucu olarak kullanılan fosfat tuzlarıdır.",
    nutritionalImpact:
      "Ürüne inorganik fosfor ekler; temel görevi teknolojik doku ve kabarma sağlamaktır.",
    whatToWatchOutFor:
      "Böbrek fonksiyonları kısıtlı olan bireylerin ve fosfor kontrolü yapması gerekenlerin yüksek fosfatlı işlenmiş gıdalara dikkat etmesi gerekir.",
  },
  E452: {
    code: "E452",
    name: "Polifosfatlar",
    group: "Emülgatör & Diğer",
    trafficLight: "red",
    trafficLightReason:
      "Yüksek inorganik fosfat katkısı nedeniyle böbrek rahatsızlığı olan bireylerin özel olarak dikkat etmesi gereken gruptadır.",
    whatItDoes:
      "İşlenmiş gıdalarda nemi ve dokuyu korumak, proteinleri bağlamak ve pH'ı stabilize etmek için kullanılır.",
    nutritionalImpact:
      "İnorganik fosfat kaynağıdır; besinsel fayda yerine ürün dokusunu koruma amacı taşır.",
    whatToWatchOutFor:
      "Böbrek rahatsızlığı olan kişilerde yüksek fosfat alımı mineral dengesini zorlayabileceği için dikkatli tüketilmelidir.",
  },
  E471: {
    code: "E471",
    name: "Yağ Asitlerinin Mono ve Digliseritleri",
    group: "Emülgatör & Diğer",
    trafficLight: "yellow",
    trafficLightReason:
      "Genel tüketimde güvenli olsa da bitkisel veya hayvansal kaynak belirsizliği nedeniyle beslenme tercihi hassasiyeti olanlar için kontrol notu taşır.",
    whatItDoes:
      "Unlu mamullerde bayatlamayı geciktiren, dondurma ve sütlü ürünlerde kremsi kıvamı sağlayan yaygın emülgatördür.",
    nutritionalImpact:
      "Yağ türevi bir bileşendir; küçük oranlarda kullanıldığı için toplam yağa katkısı azdır.",
    whatToWatchOutFor:
      "Genellikle bitkisel yağlardan üretilse de nadiren hayvansal yağ kaynaklı olabileceği için vegan/helal hassasiyeti olanlar üretici beyanını kontrol edebilir.",
  },
  E476: {
    code: "E476",
    name: "Poligliserol Polirisinoleat (PGPR)",
    group: "Emülgatör & Diğer",
    trafficLight: "green",
    trafficLightReason:
      "Çikolata ve kakao kaplamalarında izin verilen sınırlarda genel tüketimde güvenli kabul edilir.",
    whatItDoes:
      "Özellikle çikolatada akışkanlığı artırarak kalıplamayı kolaylaştıran ve daha az yağ ile pürüzsüz kaplama sağlayan emülgatördür.",
    nutritionalImpact:
      "Besin değeri katmaz; tamamen üretim ve doku akışkanlığı amaçlıdır.",
    whatToWatchOutFor:
      "İzin verilen kullanım sınırlarında güvenle kullanılır; çok aşırı miktarda alınmadıkça özel bir yan etki beklenmez.",
  },
  E500: {
    code: "E500",
    name: "Sodyum Karbonatlar (Karbonat)",
    group: "Asitlik Düzenleyiciler",
    trafficLight: "yellow",
    trafficLightReason:
      "Bilindik yemek sodası grubundandır ve güvenlidir; yalnızca sıkı sodyum kısıtlaması olanlar için miktar notu taşır.",
    whatItDoes:
      "Evdeki yemek sodası (karbonat) ile aynı gruptadır; hamuru kabartır ve asitliği dengeler.",
    nutritionalImpact:
      "Az miktarda sodyum içerir; temel işlevi kabartma ve pH ayarlamadır.",
    whatToWatchOutFor:
      "Oldukça güvenli ve bilindik bir bileşendir; yalnızca sıkı tuz/sodyum kısıtlaması olanlar toplam sodyuma dikkat edebilir.",
  },
  E501: {
    code: "E501",
    name: "Potasyum Karbonatlar",
    group: "Asitlik Düzenleyiciler",
    trafficLight: "yellow",
    trafficLightReason:
      "Sağlıklı bireylerde güvenlidir; potasyum içerdiği için potasyum kısıtlaması olan böbrek hastalarının dikkate alması gerekir.",
    whatItDoes:
      "Kabartıcı ve asitlik düzenleyici olarak kullanılır; özellikle kakao işlemede rengi ve tadı yumuşatmaya yardımcı olur.",
    nutritionalImpact:
      "Potasyum bazlı bir mineral tuzudur; kullanım miktarı düşüktür.",
    whatToWatchOutFor:
      "Sağlıklı bireylerde güvenlidir; ileri böbrek hastalığı nedeniyle potasyum kısıtlaması olan kişiler doktoruna danışmalıdır.",
  },
  E503: {
    code: "E503",
    name: "Amonyum Karbonatlar",
    group: "Asitlik Düzenleyiciler",
    trafficLight: "yellow",
    trafficLightReason:
      "Fırınlanmış ürünlerde uçarak güvenli hale gelir; hamur formundaki kokusu ve üretim kontrolü nedeniyle standart hassasiyet notu taşır.",
    whatItDoes:
      "Kuru bisküvi ve krakerlerde gevrekliği sağlayan geleneksel kabartıcıdır; pişirme sırasında uçarak hamuru kabartır.",
    nutritionalImpact:
      "Pişirme ısısıyla büyük ölçüde buharlaştığı için üründe anlamlı bir besin veya kalori bırakmaz.",
    whatToWatchOutFor:
      "Fırınlanmış ürünlerde güvenli kabul edilir; pişmemiş hamur formunda keskin kokuludur.",
  },
  E553b: {
    code: "E553b",
    name: "Talk",
    group: "Emülgatör & Diğer",
    trafficLight: "yellow",
    trafficLightReason:
      "Yüksek saflıkta gıda sınıfı talk limitler içinde güvenlidir; mineral kökenli teknolojik madde olduğu için ölçülü tüketim notu taşır.",
    whatItDoes:
      "Toz karışımlarda topaklanmayı önleyen veya kaplamalarda yüzeyin yapışmasını engelleyen mineral kökenli maddedir.",
    nutritionalImpact:
      "Sindirilmez ve emilmez; besinsel bir katkısı yoktur.",
    whatToWatchOutFor:
      "Gıdada yalnızca asbestsiz yüksek saflıkta gıda sınıfı talka izin verilir ve limitler dahilinde güvenlidir.",
  },
  E621: {
    code: "E621",
    name: "Monosodyum Glutamat (MSG)",
    group: "Emülgatör & Diğer",
    trafficLight: "yellow",
    trafficLightReason:
      "Yasal limitlerde güvenli kabul edilse de yüksek tüketimde susama/baş ağrısı hassasiyeti ve sodyum alımı nedeniyle ölçülü olunmalıdır.",
    whatItDoes:
      "Çorbalarda, cipslerde ve soslarda lezzet derinliğini (umami tadını) belirginleştiren aroma arttırıcıdır.",
    nutritionalImpact:
      "Amino asit glutamatın sodyum tuzudur; kendi başına kalori kaynağı değildir ancak sodyum içerir.",
    whatToWatchOutFor:
      "Yasal limitlerde güvenli kabul edilse de bazı hassas kişilerde yüksek miktarda tüketildiğinde baş ağrısı veya susama hissi yaratabilir; tuz alımını sınırlayanlar dikkat etmelidir.",
  },
  E627: {
    code: "E627",
    name: "Disodyum Guanilat",
    group: "Emülgatör & Diğer",
    trafficLight: "red",
    trafficLightReason:
      "Pürin türevi olduğu için gut hastalığı veya yüksek ürik asit sorunu yaşayan bireylerin özel olarak dikkat etmesi gerekir.",
    whatItDoes:
      "Genellikle E621 ile birlikte kullanılarak tuzlu atıştırmalık ve sosların lezzetini güçlendiren aroma arttırıcıdır.",
    nutritionalImpact:
      "Pürin türevi bir bileşiktir; çok az miktarda lezzet amaçlı eklenir.",
    whatToWatchOutFor:
      "Pürin metabolizmasını etkilediği için gut hastalığı veya yüksek ürik asit sorunu olan bireylerin sık tüketimden kaçınması önerilir.",
  },
  E631: {
    code: "E631",
    name: "Disodyum İnosinat",
    group: "Emülgatör & Diğer",
    trafficLight: "red",
    trafficLightReason:
      "Pürin grubundan olduğu için gut hastaları ve yüksek ürik asit düzeyi olanlar açısından özel dikkat gerektirir.",
    whatItDoes:
      "Lezzet arttırıcı olarak cips, hazır çorba ve baharat karışımlarında tadın daha dolgun hissedilmesini sağlar.",
    nutritionalImpact:
      "Pürin grubu bir nükleotid tuzudur; besleyici bir kalori katkısı yoktur.",
    whatToWatchOutFor:
      "E627 gibi pürin içerdiğinden gut hastaları veya ürik asit yüksekliği olanlar için dikkat edilmesi gereken bileşenler arasındadır.",
  },
  E901: {
    code: "E901",
    name: "Balmumu (Beyaz ve Sarı)",
    group: "Emülgatör & Diğer",
    trafficLight: "green",
    trafficLightReason:
      "Doğal yüzey parlatıcısıdır; genel tüketimde güvenli kabul edilir (yalnızca vegan tercihte not edilir).",
    whatItDoes:
      "Şekerlemelerde, meyvelerde ve kapsüllerde parlaklık sağlayan ve nem kaybını önleyen doğal parlatıcıdır.",
    nutritionalImpact:
      "Çok ince bir yüzey kaplaması olduğu için anlamlı bir kalori sağlamaz.",
    whatToWatchOutFor:
      "Genel olarak güvenlidir; hayvansal (arı) kaynaklı olduğu için vegan beslenen kişiler tarafından tercih edilmeyebilir.",
  },
  E950: {
    code: "E950",
    name: "Asesülfam K",
    group: "Tatlandırıcılar",
    trafficLight: "yellow",
    trafficLightReason:
      "Yasal limitlerde güvenli bir kalorisiz tatlandırıcıdır; çocuklarda ve günlük sıvı tüketiminde su yerine geçmemesi için ölçülü tüketim notu taşır.",
    whatItDoes:
      "Şekerden yaklaşık 200 kat daha tatlı olan, kalorisiz tatlandırıcıdır; genellikle diğer tatlandırıcılarla dengeli tat elde etmek için birlikte kullanılır.",
    nutritionalImpact:
      "Vücutta metabolize edilmeden atılır; kalori ve şeker içermez, kan şekerini yükseltmez.",
    whatToWatchOutFor:
      "Günlük kabul edilebilir alım miktarları (ADI) oldukça geniştir; yine de özellikle çocukların tatlandırıcılı içecekleri su yerine sürekli tüketmemesi önerilir.",
  },
  E951: {
    code: "E951",
    name: "Aspartam",
    group: "Tatlandırıcılar",
    trafficLight: "red",
    trafficLightReason:
      "Fenilalanin kaynağıdır; Fenilketonüri (PKU) hastalarının kesinlikle tüketmemesi gerektiği için özel tıbbi uyarı (Kırmızı) taşır.",
    whatItDoes:
      "Şekerden yaklaşık 200 kat tatlı, düşük kalorili tatlandırıcıdır; şekersiz veya azaltılmış şekerli içeceklerde tatlılık sağlar.",
    nutritionalImpact:
      "Çok az miktarla tat verdiği için pratikte neredeyse kalorisizdir; kan şekerini yükseltmez.",
    whatToWatchOutFor:
      "İçeriğinde fenilalanin amino asidi bulunur. Fenilketonüri (PKU) adı verilen nadir kalıtsal metabolizma hastalığına sahip bireyler için kesinlikle uygun değildir; bu nedenle etiketlerde mutlaka fenilalanin uyarısı yer alır.",
  },
  E952: {
    code: "E952",
    name: "Siklamat",
    group: "Tatlandırıcılar",
    trafficLight: "yellow",
    trafficLightReason:
      "Onaylı limitlerde güvenlidir; günlük alım sınırına yaklaşmamak için özellikle çocuklarda ve hamilelerde ölçülü tüketim notu taşır.",
    whatItDoes:
      "Kalorisiz bir yoğun tatlandırıcıdır; genellikle sakarin (E954) ile birlikte kullanılarak tadı yumuşatır.",
    nutritionalImpact:
      "Enerji (kalori) ve şeker eklemez; kan şekerini yükseltmez.",
    whatToWatchOutFor:
      "İzin verilen limitler dahilinde kullanılır; ancak yüksek tüketimde günlük alım sınırına yaklaşmamak adına çocuklarda ve hamilelerde sade su/süt gibi içeceklerle dengelemek önerilir.",
  },
  E954: {
    code: "E954",
    name: "Sakarin",
    group: "Tatlandırıcılar",
    trafficLight: "yellow",
    trafficLightReason:
      "Yasal limitlerde güvenlidir; hamilelik ve çocukluk döneminde sık yapay tatlandırıcı yerine ölçülü tüketim önerilir.",
    whatItDoes:
      "Çok yüksek tatlılık gücüne sahip, kalorisiz eski ve yaygın bir tatlandırıcıdır.",
    nutritionalImpact:
      "Vücutta enerjiye dönüşmez, şeker ve kalori eklemez.",
    whatToWatchOutFor:
      "Yasal limitlerde güvenli kabul edilse de hamilelik döneminde yüksek miktarda yapay tatlandırıcı tüketiminden kaçınmak için ölçülü kullanım önerilir.",
  },
  E955: {
    code: "E955",
    name: "Sukraloz",
    group: "Tatlandırıcılar",
    trafficLight: "yellow",
    trafficLightReason:
      "Onaylı limitler dahilinde kalorisiz ve güvenlidir; tatlı eşiklerini korumak ve sade su tüketimini aksatmamak için ölçülü kullanılmalıdır.",
    whatItDoes:
      "Şeker molekülünden türetilen ancak vücut tarafından kalori olarak emilmeyen çok yoğun bir tatlandırıcıdır.",
    nutritionalImpact:
      "Kalorisizdir ve kan şekerini doğrudan yükseltmez.",
    whatToWatchOutFor:
      "Onaylı limitlerde güvenlidir; çok sık tatlandırıcılı içecek içmek tat eşiklerini yükseltebileceği için sade suyla dengelemek faydalıdır.",
  },
  E960: {
    code: "E960",
    name: "Steviol Glikozitler (Stevia)",
    group: "Tatlandırıcılar",
    trafficLight: "yellow",
    trafficLightReason:
      "Bitkisel kökenli ve genel tüketimde güvenlidir; izin verilen günlük alım limitleri içinde ölçülü tüketilmesi önerilir.",
    whatItDoes:
      "Stevia bitkisinin yapraklarından elde edilen, şeker oranını azaltırken tatlılık sağlayan bitkisel kökenli tatlandırıcıdır.",
    nutritionalImpact:
      "Kalorisizdir ve şeker ilavesini azaltmaya yardımcı olur.",
    whatToWatchOutFor:
      "Genel tüketimde güvenlidir; izin verilen günlük alım miktarları içinde soğuk çay gibi ürünlerde ölçülü şekilde tüketilebilir.",
  },
};

export const BEVERAGE_PRODUCTS: BeverageProduct[] = [
  {
    id: "coca-cola-orijinal",
    barcode: "8690526011112",
    name: "Coca-Cola – Orijinal Tat",
    brand: "Coca-Cola",
    category: "Gazlı İçecekler",
    verificationStatus: "Etiketten Doğrulandı",
    servingLabel: "100 mL",
    nutrition: [
      { label: "Enerji", value: "42 kcal" },
      { label: "Şeker", value: "10,6 g" },
      { label: "Kafein", value: "Var (Kafein içerir)" },
    ],
    ingredients: [
      "Su",
      "Şeker (veya fruktoz-glikoz şurubu — parti ambalajına göre)",
      "Karbondioksit",
      "Renklendirici (Karamel E150d)",
      "Asitlik Düzenleyici (Fosforik Asit E338)",
      "Doğal aroma vericiler",
      "Kafein",
    ],
    eCodes: ["E150d", "E338"],
    allergens: ["Bilinen yaygın alerjen belirtilmemiş"],
    precautions: [
      "100 mL'de 10,6 g ilave şeker içerir (bir kutuda yaklaşık 35 g şeker); günlük şeker bütçesi gözetilmelidir.",
      "Kafein içerdiği için çocuklar, hamileler ve kafeine duyarlı bireyler tüketim saatine ve miktarına dikkat etmelidir.",
      "Fosforik asit (E338) ve şeker birleşimi sık tüketimde diş minesini aşındırabilir.",
    ],
    quickQuestions: [
      "E150d ve E338 zararlı mı?",
      "Bir kutuda ne kadar şeker ve kafein var?",
      "Çocuklar içebilir mi?",
    ],
  },
  {
    id: "coca-cola-zero",
    barcode: "8690526011129",
    name: "Coca-Cola – Zero Sugar",
    brand: "Coca-Cola",
    category: "Gazlı İçecekler",
    verificationStatus: "Etiketten Doğrulandı",
    variantNote: "Orijinal Tat'tan farklı olarak şeker yerine E955 ve E950 tatlandırıcıları kullanılır; aspartamsızdır (E951 içermez).",
    servingLabel: "100 mL",
    nutrition: [
      { label: "Enerji", value: "~0,2 kcal" },
      { label: "Şeker", value: "0 g" },
      { label: "Kafein", value: "Var (Kafein içerir)" },
    ],
    ingredients: [
      "Su",
      "Karbondioksit",
      "Renklendirici (Karamel E150d)",
      "Asitlik Düzenleyiciler (Fosforik Asit E338, Sodyum Sitrat E331)",
      "Tatlandırıcılar (Sukraloz E955, Asesülfam K E950)",
      "Koruyucu (Sodyum Benzoat E211)",
      "Doğal aroma vericiler",
      "Kafein",
    ],
    eCodes: ["E150d", "E338", "E331", "E955", "E950", "E211"],
    allergens: ["Bilinen yaygın alerjen belirtilmemiş (Aspartam içermez)"],
    precautions: [
      "Şekersiz ve kalorisiz olsa da fosforik asit (E338) içerdiği için diş minesi sağlığı açısından su ile dengelenmelidir.",
      "Kafein içerir; çocuklar ve kafeine hassas bireyler için ölçülü olunmalıdır.",
      "Aspartam (E951) içermediği için fenilalanin uyarısı taşımaz; ancak E211 ve tatlandırıcılar nedeniyle suyun yerini almamalıdır.",
    ],
    quickQuestions: [
      "Şekersiz ama neden bu uyarılara dikkat etmeliyim?",
      "Aspartam var mı, E955 ve E950 güvenli mi?",
      "E211 koruyucusu ne işe yarar?",
    ],
  },
  {
    id: "fanta-portakal",
    barcode: "8690526012010",
    name: "Fanta – Portakal",
    brand: "Fanta",
    category: "Gazlı İçecekler",
    verificationStatus: "Etiketten Doğrulandı",
    servingLabel: "100 mL",
    nutrition: [
      { label: "Enerji", value: "30 kcal" },
      { label: "Şeker", value: "7,3 g" },
      { label: "C Vitamini", value: "En az 3 mg" },
      { label: "Meyve Oranı", value: "En az %3" },
    ],
    ingredients: [
      "Su",
      "Şeker",
      "Portakal suyu konsantresi (meyve oranı en az %3)",
      "Karbondioksit",
      "Asitlik Düzenleyiciler (Sitrik Asit E330, Malik Asit E296, Sodyum Sitrat E331)",
      "Koruyucu (Potasyum Sorbat E202)",
      "Tatlandırıcılar (Siklamat E952, Sakarin E954)",
      "Renklendirici (Beta-Karoten E160a)",
      "Stabilizör (Keçiboynuzu Gamı E410)",
      "Antioksidan (Askorbik Asit E300)",
    ],
    eCodes: ["E330", "E296", "E331", "E202", "E952", "E954", "E160a", "E410", "E300"],
    allergens: ["Bilinen yaygın alerjen belirtilmemiş"],
    precautions: [
      "Hem şeker hem de tatlandırıcılar (E952, E954) bir arada kullanılarak şeker oranı 7,3 g/100 mL düzeyinde tutulmuştur.",
      "Meyve oranı en az %3 olduğu için meyve suyu değil, meyve aromalı gazlı içecek sınıfındadır.",
      "Asitlik düzenleyiciler (E330, E296) nedeniyle sık tüketimde diş minesine dikkat edilmelidir.",
    ],
    quickQuestions: [
      "İçinde hem şeker hem E952/E954 tatlandırıcı neden var?",
      "E202 koruyucusu ile E200 arasında fark var mı?",
      "Gerçek portakal suyu oranı ne kadar?",
    ],
  },
  {
    id: "sprite-limon",
    barcode: "8690526013017",
    name: "Sprite – Limon Aromalı Gazoz",
    brand: "Sprite",
    category: "Gazlı İçecekler",
    verificationStatus: "Etiketten Doğrulandı",
    servingLabel: "100 mL",
    nutrition: [
      { label: "Enerji", value: "13 kcal" },
      { label: "Şeker", value: "3,1 g" },
      { label: "Kafein", value: "İçermez" },
    ],
    ingredients: [
      "Su",
      "Şeker",
      "Karbondioksit",
      "Asitlik Düzenleyiciler (Sitrik Asit E330, Sodyum Sitrat E331)",
      "Tatlandırıcılar (Asesülfam K E950, Aspartam E951)",
      "Koruyucu (Sodyum Benzoat E211)",
      "Doğal limon ve misket limonu aroma vericileri",
    ],
    eCodes: ["E330", "E331", "E950", "E951", "E211"],
    allergens: ["Fenilalanin kaynağı içerir (Aspartam E951 — PKU uyarısı)"],
    precautions: [
      "Aspartam (E951) içerdiği için etiketinde 'Fenilalanin kaynağı içerir' uyarısı yer alır; Fenilketonüri (PKU) hastaları tüketmemelidir.",
      "Düşük şeker (3,1 g/100 mL) için tatlandırıcılarla formüle edilmiştir; sitrik asit nedeniyle diş sağlığı gözetilmelidir.",
    ],
    quickQuestions: [
      "Fenilketonüri uyarısı ne demek?",
      "Şekeri neden diğer gazozlardan daha düşük?",
      "E951 ve E950 güvenli mi?",
    ],
  },
  {
    id: "schweppes-mandalina",
    barcode: "8690526014014",
    name: "Schweppes – Mandalina",
    brand: "Schweppes",
    category: "Gazlı İçecekler",
    verificationStatus: "Etiketten Doğrulandı",
    servingLabel: "100 mL",
    nutrition: [
      { label: "Enerji", value: "26 kcal" },
      { label: "Şeker", value: "~6,1 g" },
      { label: "Mandalina Suyu", value: "En az %2,5 konsantre" },
    ],
    ingredients: [
      "Su",
      "Şeker",
      "Mandalina suyu konsantresi (en az %2,5)",
      "Karbondioksit",
      "Asitlik Düzenleyici (Sitrik Asit E330, Sodyum Sitrat E331)",
      "Antioksidan (Askorbik Asit E300)",
      "Tatlandırıcılar (Asesülfam K E950, Sukraloz E955)",
      "Koruyucu (Potasyum Sorbat E202)",
      "Renklendirici (Beta-Karoten E160a)",
      "Stabilizörler (Gam Arabik E414, Sükroz Asetat İzobutirat E444)",
      "Doğal mandalina aroma vericileri",
    ],
    eCodes: ["E330", "E331", "E300", "E950", "E955", "E202", "E160a", "E414", "E444"],
    allergens: ["Bilinen yaygın alerjen belirtilmemiş"],
    precautions: [
      "Şeker (~6,1 g/100 mL) ve yoğun tatlandırıcılar (E950, E955) bir arada bulunur.",
      "E414 ve E444 maddeleri mandalina aroma yağlarının içecek içinde eşit dağılmasını sağlayan stabilizörlerdir.",
    ],
    quickQuestions: [
      "E444 ve E414 ne işe yarıyor?",
      "İçindeki tatlandırıcılar hangileri?",
      "Diğer gazlı içeceklerden farkı ne?",
    ],
  },
  {
    id: "fuse-tea-seftali",
    barcode: "8690526015011",
    name: "Fuse Tea – Şeftali",
    brand: "Fuse Tea",
    category: "Soğuk Çaylar",
    verificationStatus: "Etiketten Doğrulandı",
    servingLabel: "100 mL",
    nutrition: [
      { label: "Enerji", value: "20 kcal" },
      { label: "Şeker", value: "4,6 g" },
      { label: "Kafein", value: "45 mg/L (~4,5 mg/100 mL)" },
      { label: "Çay Ekstraktı", value: "%0,1" },
    ],
    ingredients: [
      "Su",
      "Şeker",
      "Şeftali suyu konsantresi (en az %0,1)",
      "Çay ekstraktı (%0,1)",
      "Asitlik Düzenleyiciler (Sitrik Asit E330, Malik Asit E296, Sodyum Sitrat E331)",
      "Tatlandırıcı (Steviol Glikozitler E960)",
      "Antioksidan (Askorbik Asit E300)",
      "Şeftali aroma vericileri",
    ],
    eCodes: ["E330", "E296", "E331", "E960", "E300"],
    allergens: ["Bilinen yaygın alerjen belirtilmemiş"],
    precautions: [
      "Çay ekstraktından gelen az miktarda kafein (45 mg/L) içerir; küçük çocuklar için tüketimi sınırlandırılmalıdır.",
      "Şeker miktarını düşürmek için bitkisel kökenli Stevia tatlandırıcısı (E960) ile desteklenmiştir.",
    ],
    quickQuestions: [
      "E960 (Stevia) nedir ve güvenli mi?",
      "İçinde ne kadar kafein var?",
      "Gerçek şeftali oranı kaç?",
    ],
  },
  {
    id: "fuse-tea-limon",
    barcode: "8690526015028",
    name: "Fuse Tea – Limon",
    brand: "Fuse Tea",
    category: "Soğuk Çaylar",
    verificationStatus: "Ambalaj Kontrolü Gerekli",
    verificationNote:
      "Bu çeşitte kesin E-kodları ve şeker/tatlandırıcı oranları parti ve şişe boyutuna göre değişebildiğinden satın alırken fiziksel ambalaj etiketi kontrol edilmelidir.",
    servingLabel: "100 mL (Referans aralık)",
    nutrition: [
      { label: "Enerji", value: "Etiket kontrolü gerekli (~19–22 kcal)" },
      { label: "Şeker", value: "Etiket kontrolü gerekli" },
      { label: "Kafein", value: "Çay ekstraktı kaynaklı" },
    ],
    ingredients: [
      "Su",
      "Şeker",
      "Çay ekstraktı ve limon suyu konsantresi",
      "Olası Asitlik Düzenleyiciler (E330 Sitrik Asit, E331 Sodyum Sitrat)",
      "Olası Antioksidan (E300 Askorbik Asit)",
      "Limon aroma vericileri (güncel etiket kontrol edilmeli)",
    ],
    eCodes: ["E330", "E331", "E300"],
    allergens: ["Güncel ambalaj üzerindeki alerjen satırı kontrol edilmelidir"],
    precautions: [
      "Üretim partisine göre tatlandırıcı (ör. stevia E960) veya farklı asitlik düzenleyici eklenmiş olabilir; fiziksel şişe üzerindeki içindekiler tablosuna bakılmalıdır.",
      "Çay bazlı içecek olduğu için az miktarda kafein içerebilir.",
    ],
    quickQuestions: [
      "Neden ambalaj kontrolü öneriliyor?",
      "Fuse Tea Limon'da tatlandırıcı var mı?",
      "Olası E-kodları ne işe yarar?",
    ],
  },
  {
    id: "cappy-pulpy-portakal",
    barcode: "8690526016018",
    name: "Cappy – Pulpy Portakal",
    brand: "Cappy",
    category: "Meyve Suları & Meyveli",
    verificationStatus: "Etiketten Doğrulandı",
    servingLabel: "100 mL",
    nutrition: [
      { label: "Enerji", value: "42 kcal" },
      { label: "Şeker", value: "10,1 g" },
      { label: "Portakal Pulpu", value: "%5" },
      { label: "Meyve Oranı", value: "En az %10" },
    ],
    ingredients: [
      "Su",
      "Şeker",
      "Portakal suyu konsantresi (meyve oranı en az %10)",
      "Portakal pulpu (%5)",
      "Asitlik Düzenleyici (Sitrik Asit E330, Sodyum Sitrat E331)",
      "Stabilizörler (Gam Arabik E414, Ağaç Reçinesinin Gliserol Esterleri E445)",
      "Antioksidan (Askorbik Asit E300)",
      "Renklendirici (Beta-Karoten E160a)",
      "Doğal portakal aroma vericileri",
    ],
    eCodes: ["E330", "E331", "E414", "E445", "E300", "E160a"],
    allergens: ["Bilinen yaygın alerjen belirtilmemiş"],
    precautions: [
      "%100 meyve suyu değildir; meyve oranı en az %10 olan şeker ilaveli meyveli içecektir.",
      "100 mL'de 10,1 g şeker içerir; posalı (pulp) yapısı tokluk hissine bir miktar katkı sağlasa da şeker alımına dikkat edilmelidir.",
    ],
    quickQuestions: [
      "Bu ürün %100 meyve suyu mu?",
      "E445 ve E414 neden konmuş?",
      "Şeker oranı ne kadar yüksek?",
    ],
  },
  {
    id: "cappy-seftali-nektari",
    barcode: "8690526016025",
    name: "Cappy – Şeftali Nektarı",
    brand: "Cappy",
    category: "Meyve Suları & Meyveli",
    verificationStatus: "Etiketten Doğrulandı",
    variantNote: "Nektar sınıfındadır: %100 meyve suyu değildir; mevzuat gereği su ve şeker ilavesiyle en az %50 meyve püresi/suyu içerir.",
    servingLabel: "100 mL",
    nutrition: [
      { label: "Enerji", value: "51,4 kcal" },
      { label: "Şeker", value: "12,6 g" },
      { label: "Meyve Oranı", value: "En az %50" },
    ],
    ingredients: [
      "Şeftali püresi / konsantresi (meyve oranı en az %50)",
      "Su",
      "Şeker",
      "Asitlik Düzenleyici (Sitrik Asit E330)",
    ],
    eCodes: ["E330"],
    allergens: ["Bilinen yaygın alerjen belirtilmemiş"],
    precautions: [
      "Katkı maddesi olarak yalnızca sitrik asit (E330) belirtilmiştir; ancak 100 mL'de 12,6 g şeker içerdiği için porsiyon kontrolü önemlidir.",
      "Nektar ibaresi su ve ilave şeker içerdiğini gösterir; taze bütün meyvedeki lifin yerini tutmaz.",
    ],
    quickQuestions: [
      "Meyve nektarı ile %100 meyve suyu arasındaki fark nedir?",
      "Katkı maddesi az ama şekeri neden 12,6 g?",
      "E330 sitrik asit ne işe yarar?",
    ],
  },
  {
    id: "dimes-seftali-nektari",
    barcode: "8690552001012",
    name: "Dimes – Şeftali Nektarı",
    brand: "Dimes",
    category: "Meyve Suları & Meyveli",
    verificationStatus: "Ambalaj Kontrolü Gerekli",
    verificationNote:
      "Seri ve ambalaj boyutuna göre antioksidan (E300) veya ilave şeker/tatlandırıcı farkları olabileceğinden güncel kutu üzerindeki içindekiler, besin ve alerjen tablosu kontrol edilmelidir.",
    servingLabel: "100 mL (Ambalaj kontrolü önerilir)",
    nutrition: [
      { label: "Enerji", value: "Ambalajdan doğrulanmalı (~45–55 kcal)" },
      { label: "Şeker", value: "Ambalajdan doğrulanmalı" },
      { label: "Meyve Oranı", value: "Nektar sınıfı (genellikle en az %50)" },
    ],
    ingredients: [
      "Şeftali püresi / suyu",
      "Su",
      "Şeker",
      "Olası Asitlik Düzenleyici (Sitrik Asit E330)",
      "Olası Antioksidan (Askorbik Asit E300 — ambalajdan kontrol edilmeli)",
    ],
    eCodes: ["E330", "E300"],
    allergens: ["Güncel kutu üzerindeki alerjen bilgisi kontrol edilmelidir"],
    precautions: [
      "Nektar sınıfı ürünler meyve püresinin yanı sıra su ve ilave şeker içerir; şeker hassasiyeti olanlar porsiyonu sınırlamalıdır.",
      "Satın alınan kutunun arka yüzündeki besin değerleri ve son içerik listesi esas alınmalıdır.",
    ],
    quickQuestions: [
      "Neden ambalaj kontrolü gerekli yazıyor?",
      "Olası E330 ve E300 maddeleri ne anlama geliyor?",
      "Meyve nektarı ne kadar şeker içerir?",
    ],
  },
  {
    id: "cappy-visneli",
    barcode: "8690526016032",
    name: "Cappy – Vişneli İçecek",
    brand: "Cappy",
    category: "Meyve Suları & Meyveli",
    verificationStatus: "Etiketten Doğrulandı",
    servingLabel: "100 mL",
    nutrition: [
      { label: "Enerji", value: "47,4 kcal" },
      { label: "Şeker", value: "11,4 g" },
      { label: "Meyve Oranı", value: "En az %13" },
    ],
    ingredients: [
      "Su",
      "Şeker",
      "Vişne suyu konsantresi (meyve oranı en az %13)",
      "Asitlik Düzenleyici (Sitrik Asit E330)",
      "Vişne aroma vericisi",
    ],
    eCodes: ["E330"],
    allergens: ["Bilinen yaygın alerjen belirtilmemiş"],
    precautions: [
      "Meyve oranı en az %13 olan meyveli içecek kategorisindedir; yüksek meyve oranlı nektar veya %100 meyve suyu değildir.",
      "100 mL'de 11,4 g şeker içerir; sık tüketimde günlük serbest şeker alımını hızla yükseltebilir.",
    ],
    quickQuestions: [
      "Sadece E330 var ama dikkat etmem gereken şey ne?",
      "Meyve oranı %13 ne anlama geliyor?",
      "Vişne suyu ile vişneli içecek farkı nedir?",
    ],
  },
  {
    id: "icim-meyveli-kefir",
    barcode: "8690624002015",
    name: "İçim – Meyveli Kefir (Çilekli)",
    brand: "İçim",
    category: "Süt & Süt Bazlı",
    verificationStatus: "Etiketten Doğrulandı",
    variantNote: "İçim Sade Kefir'den farklı olarak meyve preparatı, ilave şeker ve kıvam düzenleyici karragenan (E407) içerir.",
    servingLabel: "100 mL",
    nutrition: [
      { label: "Enerji", value: "~60 kcal" },
      { label: "Şeker", value: "8,5 g" },
      { label: "Protein", value: "2,7 g" },
      { label: "Kültür", value: "Probiyotik kefir kültürü" },
    ],
    ingredients: [
      "Pastörize inek sütü",
      "Çilek sosu / preparatı (çilek, şeker, doğal aroma)",
      "Kıvam Arttırıcı / Stabilizör (Karragenan E407)",
      "Kefir kültürü ve probiyotik mikroorganizmalar",
    ],
    eCodes: ["E407"],
    allergens: ["Süt (Laktoz ve süt proteinleri içerir)"],
    precautions: [
      "Süt alerjisi olanlar tüketmemelidir; laktoz intoleransı olanların bireysel toleransına göre denenmelidir.",
      "Meyve sosu nedeniyle 100 mL'de ~8,5 g şeker içerir; şekersiz tüketim için Sade Kefir çeşidi tercih edilebilir.",
      "İçindeki E407 koruyucu değil, meyvenin ve sütün ayrışmasını önleyen deniz yosunu kaynaklı kıvam düzenleyicidir.",
    ],
    quickQuestions: [
      "İçindeki E407 zararlı mı, ne işe yarar?",
      "Sade kefirle arasındaki temel farklar neler?",
      "Şeker oranı yüksek mi?",
    ],
  },
  {
    id: "sutas-ayran",
    barcode: "8690565003018",
    name: "Sütaş – Ayran",
    brand: "Sütaş",
    category: "Süt & Süt Bazlı",
    verificationStatus: "Etiketten Doğrulandı",
    servingLabel: "100 mL",
    nutrition: [
      { label: "Protein", value: "~2 g" },
      { label: "Karbonhidrat", value: "2 g" },
      { label: "Kalsiyum", value: "80 mg" },
      { label: "E-Kodu", value: "Belirtilmemiş (Katkısız formül)" },
    ],
    ingredients: [
      "Yoğurt (pastörize inek sütü ve yoğurt kültürü)",
      "Su",
      "Tuz",
    ],
    eCodes: [],
    allergens: ["Süt (Laktoz ve süt proteini içerir)"],
    precautions: [
      "Süt alerjisi olan bireyler tüketmemelidir; yoğurt fermantasyonu laktozu bir miktar azaltsa da laktoz içerir.",
      "Tuz içerdiği için hipertansiyon veya tuz kısıtlaması olan kişilerin porsiyon ve günlük toplam tuz alımını hesaba katması gerekir.",
    ],
    quickQuestions: [
      "Hiç E-kodu olmaması nasıl mümkün oluyor?",
      "Tuz ve laktoz açısından kimler dikkat etmeli?",
      "Günlük kalsiyum ve protein katkısı nasıl?",
    ],
  },
  {
    id: "icim-sade-kefir",
    barcode: "8690624002022",
    name: "İçim – Sade Kefir",
    brand: "İçim",
    category: "Süt & Süt Bazlı",
    verificationStatus: "Etiketten Doğrulandı",
    variantNote: "Meyveli Kefir'den farklı olarak ilave şeker ve E407 kıvam arttırıcı içermez; yalnızca süt ve probiyotik kültürlerden oluşur.",
    servingLabel: "100 mL",
    nutrition: [
      { label: "Enerji", value: "~43 kcal" },
      { label: "Yağ", value: "2,5 g" },
      { label: "Protein", value: "2,8 g" },
      { label: "Karbonhidrat", value: "2,4 g" },
    ],
    ingredients: [
      "Pastörize inek sütü",
      "Kefir mayası ve probiyotik kültürler (Bifidobacterium, Lactobacillus acidophilus)",
    ],
    eCodes: [],
    allergens: ["Süt (Laktoz ve süt proteini içerir)"],
    precautions: [
      "Süt proteini alerjisi olanlar için uygun değildir.",
      "İlave şeker içermez; etiketteki 2,4 g karbonhidrat sütün doğal süt şekeri (laktoz) kaynaklıdır.",
      "Bifidobacterium ve Lactobacillus acidophilus gibi faydalı probiyotik bakteriler içerir.",
    ],
    quickQuestions: [
      "Bifidobacterium ve Lactobacillus acidophilus ne işe yarar?",
      "Meyveli kefire göre neden daha sade?",
      "Laktoz intoleransı olanlar içebilir mi?",
    ],
  },
  {
    id: "pinar-uht-sut",
    barcode: "8690562004011",
    name: "Pınar – UHT Süt",
    brand: "Pınar",
    category: "Süt & Süt Bazlı",
    verificationStatus: "Etiketten Doğrulandı",
    servingLabel: "100 mL",
    nutrition: [
      { label: "Protein", value: "~3,0 g" },
      { label: "Kalsiyum", value: "~120 mg" },
      { label: "Vitaminler", value: "B2 ve B12 Vitamini" },
      { label: "E-Kodu", value: "Belirtilmemiş (Katkısız)" },
    ],
    ingredients: ["%100 İnek Sütü (UHT ısıl işlem görmüştür)"],
    eCodes: [],
    allergens: ["Süt (Laktoz ve süt proteini içerir)"],
    precautions: [
      "UHT (Ultra High Temperature) bir katkı maddesi değil, sütü 135–150 °C'de birkaç saniye ısıtarak mikroorganizmalardan arındıran ve koruyucusuz raf ömrü sağlayan fiziksel ısıl işlemdir.",
      "Süt alerjisi veya laktoz intoleransı olan kişilerin laktozsuz/bitkisel alternatiflere yönelmesi gerekir.",
      "Kutu açıldıktan sonra buzdolabında saklanmalı ve birkaç gün içinde tüketilmelidir.",
    ],
    quickQuestions: [
      "UHT sütte koruyucu madde var mı, uzun süre nasıl bozulmuyor?",
      "UHT işlemi sütün vitaminlerini yok eder mi?",
      "Kutu açıldıktan sonra ne kadar dayanır?",
    ],
  },
  {
    id: "nestle-nesquik-sut",
    barcode: "8690632005019",
    name: "Nestlé – Nesquik Kakaolu Süt",
    brand: "Nestlé",
    category: "Süt & Süt Bazlı",
    verificationStatus: "Etiketten Doğrulandı",
    servingLabel: "180 mL (1 Kutu)",
    nutrition: [
      { label: "Enerji (180 mL)", value: "~119 kcal" },
      { label: "Protein (180 mL)", value: "5,4 g" },
      { label: "Şeker (180 mL)", value: "19 g" },
      { label: "Vitamin & Mineral", value: "D, B1, Ca, P, Fe, Zn" },
    ],
    ingredients: [
      "Yarım yağlı süt",
      "Şeker",
      "Yağı azaltılmış kakao tozu",
      "Vitamin ve mineraller (D, B1, kalsiyum, fosfor, demir, çinko)",
      "Stabilizörler / Kıvam Arttırıcılar (Jellan Gam E418, Karragenan E407)",
      "Aroma verici",
    ],
    eCodes: ["E418", "E407"],
    allergens: ["Süt (Laktoz ve süt proteini içerir)"],
    precautions: [
      "E407 ve E418 koruyucu değildir; kakaonun kutu dibine çökmesini önlemek için kullanılan kıvam/stabilite düzenleyicilerdir.",
      "180 mL tek kutuda toplam 19 g şeker (sütün doğal laktozu + ilave şeker) bulunduğundan çocuklarda günlük ilave şeker tüketimine dikkat edilmelidir.",
    ],
    quickQuestions: [
      "E418 ve E407 koruyucu mu, neden kakaolu sütte var?",
      "1 kutuda 19 g şeker çok mu?",
      "İçindeki D, B1 ve demir destekleri faydalı mı?",
    ],
  },
  {
    id: "beypazari-maden-suyu",
    barcode: "8690767006014",
    name: "Beypazarı – Doğal Maden Suyu",
    brand: "Beypazarı",
    category: "Maden Suyu & Aromalı",
    verificationStatus: "Ambalaj Kontrolü Gerekli",
    verificationNote:
      "Sade doğal maden suyunda katkı maddesi ve alerjen yoktur; ancak kaynağa göre sodyum, bikarbonat ve magnezyum gibi kesin değerler için şişe üzerindeki mineral tablosu kontrol edilmelidir.",
    variantNote: "Sade doğal maden suyudur; aromalı/meyveli maden sularından farklı olarak şeker, asitlik düzenleyici ve aroma içermez.",
    servingLabel: "100 mL",
    nutrition: [
      { label: "Enerji / Şeker", value: "0 kcal · 0 g şeker" },
      { label: "Katkı / E-Kodu", value: "Yok (Doğal kaynak suyu)" },
      { label: "Mineral Tablosu", value: "Şişe etiketinden kontrol edilmeli" },
    ],
    ingredients: ["Doğal maden suyu", "Doğal karbondioksit"],
    eCodes: [],
    allergens: ["Alerjen içermez"],
    precautions: [
      "Sade doğal maden suyu şekersiz ve katkısızdır; ancak kaynakların doğal sodyum düzeyi değişkenlik gösterebilir.",
      "Yüksek tansiyon veya böbrek rahatsızlığı nedeniyle sodyum/mineral kısıtlaması olanların şişe üzerindeki mineral analiz tablosunu kontrol etmesi önerilir.",
    ],
    quickQuestions: [
      "Sade maden suyu ile soda arasındaki fark nedir?",
      "Mineral tablosunda nelere bakmalıyım?",
      "Tansiyon hastaları günde ne kadar içebilir?",
    ],
  },
  {
    id: "kizilay-mandalina-maden-suyu",
    barcode: "8690773007015",
    name: "Kızılay – Mandalina Aromalı Maden Suyu",
    brand: "Kızılay",
    category: "Maden Suyu & Aromalı",
    verificationStatus: "Etiketten Doğrulandı",
    variantNote: "Sade maden suyundan ayrı olarak ilave şeker, aroma, stabilizör ve renklendirici içerir; şekersiz maden suyuyla karıştırılmamalıdır.",
    servingLabel: "100 mL",
    nutrition: [
      { label: "Enerji", value: "37 kcal" },
      { label: "Şeker", value: "~9 g" },
      { label: "C Vitamini", value: "40 mg" },
      { label: "Magnezyum", value: "31,7 mg" },
    ],
    ingredients: [
      "Doğal maden suyu",
      "Şeker",
      "Mandalina aroma vericileri",
      "Asitlik Düzenleyici (Sitrik Asit E330)",
      "Stabilizörler (Gam Arabik E414, Ağaç Reçinesinin Gliserol Esterleri E445)",
      "Antioksidan (Askorbik Asit / C Vitamini E300)",
      "Renklendiriciler (Beta-apo-8'-karotenal E160e, Beta-Karoten E160a)",
    ],
    eCodes: ["E330", "E414", "E445", "E300", "E160e", "E160a"],
    allergens: ["Bilinen yaygın alerjen belirtilmemiş"],
    precautions: [
      "Maden suyu bazlı olsa da 100 mL'de ~9 g şeker içerir; sade maden suyu gibi sınırsız tüketilmemelidir.",
      "C vitamini (40 mg) ve magnezyum (31,7 mg) içermesine karşın ilave şeker içeriği mutlaka hesaba katılmalıdır.",
    ],
    quickQuestions: [
      "Sade maden suyundan farkı nedir?",
      "C vitamini ve magnezyum var ama neden 37 kcal?",
      "E160e ve E445 maddeleri ne işe yarıyor?",
    ],
  },
  {
    id: "fresa-limonlu-maden-suyu",
    barcode: "8690785008012",
    name: "Freşa – Limonlu Maden Suyu",
    brand: "Freşa",
    category: "Maden Suyu & Aromalı",
    verificationStatus: "Etiketten Doğrulandı",
    variantNote: "İnişdibi Limonlu çeşidine ait veridir; doğal maden suyu ve %4 limon suyu içerir.",
    servingLabel: "100 mL",
    nutrition: [
      { label: "Enerji", value: "~2 kcal" },
      { label: "Şeker", value: "0,33 g" },
      { label: "Limon Suyu", value: "%4" },
      { label: "E-Kodu", value: "Belirtilmemiş" },
    ],
    ingredients: [
      "Doğal maden suyu",
      "Limon suyu (%4)",
      "Doğal limon aroma vericisi",
    ],
    eCodes: [],
    allergens: ["Alerjen içermez"],
    precautions: [
      "Aromalı maden suları arasında çok düşük şeker (0,33 g/100 mL) ve kalori (~2 kcal) profiline sahiptir.",
      "Limon suyu içeriğinden dolayı hafif asidik yapıdadır; hassas mide veya diş minesi olanların ölçülü tüketmesi önerilir.",
    ],
    quickQuestions: [
      "Diğer aromalı maden sularına göre şekeri neden bu kadar az?",
      "Hiç E-kodu olmadan nasıl limon aroması sağlanıyor?",
      "Günde kaç şişe içilebilir?",
    ],
  },
  {
    id: "powerade-ice-blast",
    barcode: "8690526019019",
    name: "Powerade – Ice Blast",
    brand: "Powerade",
    category: "Gazlı İçecekler",
    verificationStatus: "Etiketten Doğrulandı",
    variantNote: "Elektrolit ve sıvı desteği sağlayan izotonik spor içeceğidir; günlük susuzluk giderici sade suyun yerine değil yoğun egzersiz sonrası için tasarlanmıştır.",
    servingLabel: "100 mL",
    nutrition: [
      { label: "Enerji", value: "17 kcal" },
      { label: "Şeker", value: "3,9 g" },
      { label: "Sodyum", value: "50 mg" },
      { label: "Elektrolit", value: "Sodyum & Potasyum" },
    ],
    ingredients: [
      "Su",
      "Dekstroz / Şeker",
      "Asitlik Düzenleyiciler (Sitrik Asit E330, Sodyum Sitrat E331, Malik Asit E296, Potasyum Sitrat E332)",
      "Stabilizörler (Gam Arabik E414, Ağaç Reçinesinin Gliserol Esterleri E445)",
      "Tatlandırıcılar (Sukraloz E955, Asesülfam K E950)",
      "Renklendirici (Brillant Blue FCF E133)",
      "Aroma vericiler",
    ],
    eCodes: ["E330", "E331", "E296", "E332", "E414", "E445", "E955", "E950", "E133"],
    allergens: ["Bilinen yaygın alerjen belirtilmemiş"],
    precautions: [
      "Spor yapmayan çocuk ve gençlerin günlük içecek olarak sürekli tüketmesi yerine su tercih etmesi önerilir.",
      "Sodyum (50 mg/100 mL) ve potasyum (E332) içerir; yüksek tansiyon veya böbrek hassasiyeti olanlar dikkat etmelidir.",
      "Mavi rengini veren E133 sentetik boya ile tatlandırıcılar (E955, E950) bir arada yer alır.",
    ],
    quickQuestions: [
      "Çocuklar ve gençler spor yapmadan içebilir mi?",
      "İçindeki mavi renk (E133) nedir?",
      "Elektrolitler (E331, E332) ne işe yarıyor?",
    ],
  },
];

export function findBeverageByBarcode(barcode: string): BeverageProduct | undefined {
  const clean = barcode.trim();
  return BEVERAGE_PRODUCTS.find((p) => p.barcode === clean);
}

const LEVEL_RANK: Record<TrafficLightLevel, number> = {
  green: 0,
  yellow: 1,
  red: 2,
};

function parseFirstNumber(text: string): number | null {
  const m = text.replace(",", ".").match(/(\d+(?:\.\d+)?)/);
  return m ? parseFloat(m[1]) : null;
}

export function getSugarPer100Ml(product: BeverageProduct): number | null {
  const sugarMetric = product.nutrition.find((n) =>
    n.label.toLowerCase().includes("şeker")
  );
  if (!sugarMetric) return null;
  const val = sugarMetric.value.toLowerCase();
  if (val.includes("kontrol") || val.includes("doğrulanmalı")) return null;
  const parsed = parseFirstNumber(val);
  if (parsed === null) return null;
  // Normalize 180 mL serving (e.g. Nesquik 19 g / 180 mL -> ~10.56 g/100 mL)
  if (
    sugarMetric.label.includes("180 mL") ||
    product.servingLabel.includes("180 mL")
  ) {
    return (parsed / 180) * 100;
  }
  return parsed;
}

export interface ClassifiedItem {
  level: TrafficLightLevel;
  reason: string;
}

export function classifyNutritionMetric(
  metric: NutritionMetric,
  product: BeverageProduct
): ClassifiedItem {
  const label = metric.label.toLowerCase();
  const value = metric.value.toLowerCase();

  if (
    value.includes("kontrol") ||
    value.includes("doğrulanmalı")
  ) {
    return {
      level: "red",
      reason:
        "Ambalaj kontrolü gerekli: Şişe veya üretim partisine göre değerler değişebildiğinden satın alınan ürünün etiketi kontrol edilmelidir.",
    };
  }

  if (label.includes("şeker")) {
    const sugar100 = getSugarPer100Ml(product);
    if (sugar100 !== null && sugar100 > 8) {
      return {
        level: "red",
        reason: `100 mL başına ${sugar100.toFixed(1).replace(".", ",")} g ilave/toplam şeker içerir (>8 g/100 mL sınırı üzeri). Porsiyon ve günlük şeker bütçesi gözetilmelidir.`,
      };
    }
    if (sugar100 !== null && sugar100 > 1.5) {
      return {
        level: "yellow",
        reason:
          "Orta düzeyde şeker içerir; diğer içeceklerle birlikte günlük toplam şeker alımı dengelenmelidir.",
      };
    }
    return {
      level: "green",
      reason:
        "Çok düşük veya sıfır şeker içerdiği için şeker yükü açısından genel tüketimde rahattır.",
    };
  }

  if (label.includes("kafein")) {
    if (value.includes("içermez")) {
      return {
        level: "green",
        reason: "Kafein içermez; kafein hassasiyeti olanlar için uygundur.",
      };
    }
    return {
      level: "yellow",
      reason:
        "Kafein içerir; çocuklar, hamileler ve kafeine duyarlı kişiler tüketim saati ve miktarına dikkat etmelidir.",
    };
  }

  if (label.includes("sodyum") || label.includes("elektrolit")) {
    return {
      level: "yellow",
      reason:
        "Sodyum ve potasyum gibi elektrolitler içerir; tansiyon veya böbrek hassasiyeti olanların toplam alımı gözetmesi gerekir.",
    };
  }

  if (label.includes("karbonhidrat")) {
    const isDairy = product.category === "Süt & Süt Bazlı";
    return {
      level: isDairy ? "yellow" : "green",
      reason: isDairy
        ? "Doğal süt şekeri (laktoz) kaynaklıdır; laktoz intoleransı olanların bireysel toleransına göre tüketmesi gerekir."
        : "Düşük düzeyde karbonhidrat içerir.",
    };
  }

  if (label.includes("enerji")) {
    const kcal = parseFirstNumber(value);
    if (kcal !== null && kcal >= 35) {
      return {
        level: "yellow",
        reason:
          "Kalori içeriği büyük ölçüde şeker veya süt bileşenlerinden gelir; günlük enerji dengesinde hesaba katılmalıdır.",
      };
    }
    return {
      level: "green",
      reason: "Düşük veya sıfır kalori profiline sahiptir.",
    };
  }

  if (label.includes("e-kodu") || label.includes("katkı")) {
    return {
      level: "green",
      reason: "Etiketinde E-kodu veya ilave katkı maddesi belirtilmemiştir.",
    };
  }

  return {
    level: "green",
    reason:
      "Besinsel bileşen veya doğal meyve/mineral/kültür bilgisidir; genel tüketimde olumlu veya nötr bir göstergedir.",
  };
}

export function extractECodesFromText(text: string): string[] {
  const found: string[] = [];
  const regex = /\bE\s?(\d{3}[a-z]?)\b/gi;
  let m: RegExpExecArray | null;
  while ((m = regex.exec(text)) !== null) {
    const normalized = `E${m[1]}`;
    const key = Object.keys(E_CODE_DICTIONARY).find(
      (k) => k.toLowerCase() === normalized.toLowerCase()
    );
    if (key && !found.includes(key)) {
      found.push(key);
    }
  }
  return found;
}

export function classifyIngredientItem(
  ingredientText: string,
  product: BeverageProduct
): ClassifiedItem {
  const lower = ingredientText.toLowerCase();

  // Check if ingredient explicitly says label control is required
  if (lower.includes("kontrol edilmeli")) {
    return {
      level: "red",
      reason:
        "Ambalaj kontrolü gerekli: Seri veya şişeye göre değişiklik gösterebileceğinden güncel fiziksel etiket kontrol edilmelidir.",
    };
  }

  // Check E-codes referenced inside this ingredient line
  const embeddedCodes = extractECodesFromText(ingredientText);
  if (embeddedCodes.length > 0) {
    let highest: TrafficLightLevel = "green";
    const reasons: string[] = [];
    for (const code of embeddedCodes) {
      const info = E_CODE_DICTIONARY[code];
      if (!info) continue;
      if (LEVEL_RANK[info.trafficLight] > LEVEL_RANK[highest]) {
        highest = info.trafficLight;
      }
      reasons.push(`${info.code} (${info.name}): ${info.trafficLightReason}`);
    }
    if (reasons.length > 0) {
      return {
        level: highest,
        reason: reasons.join(" "),
      };
    }
  }

  // Check sugar / fruit syrup with sugar
  if (lower.includes("şeker") || lower.includes("dekstroz") || lower.includes("fruktoz")) {
    const sugar100 = getSugarPer100Ml(product);
    if (sugar100 !== null && sugar100 > 8) {
      return {
        level: "red",
        reason: `Bu üründe 100 mL'de ${sugar100.toFixed(1).replace(".", ",")} g şeker bulunur (>8 g/100 mL); yüksek ilave şeker nedeniyle özel porsiyon dikkati gerektirir.`,
      };
    }
    return {
      level: "yellow",
      reason:
        "İlave şeker kaynağıdır; günlük serbest şeker alımını aşmamak için ölçülü tüketim önerilir.",
    };
  }

  if (lower.includes("kafein")) {
    return {
      level: "yellow",
      reason:
        "Kafein içerir; çocuklar, hamileler ve kafeine duyarlı bireyler için tüketim miktarı ve saati önemlidir.",
    };
  }

  if (lower.includes("süt")) {
    return {
      level: "yellow",
      reason:
        "Süt proteini ve doğal laktoz içerir; süt alerjisi olanlar tüketmemeli, laktoz hassasiyeti olanlar dikkat etmelidir.",
    };
  }

  if (lower === "tuz" || lower.includes("tuz")) {
    return {
      level: "yellow",
      reason:
        "Tuz (sodyum) içerir; yüksek tansiyon veya tuz kısıtlaması olan kişilerin günlük toplam tuz alımını gözetmesi gerekir.",
    };
  }

  if (lower.includes("karbondioksit")) {
    if (lower.includes("doğal karbondioksit")) {
      return {
        level: "green",
        reason:
          "Doğal maden suyundaki doğal gazlılığı sağlar; genel tüketimde güvenlidir.",
      };
    }
    return {
      level: "yellow",
      reason:
        "İçeceğe gazlılık ve hafif asidik yapı kazandırır; hassas mide veya reflü şikayeti olanlar ölçülü tüketmelidir.",
    };
  }

  if (lower.includes("aroma")) {
    return {
      level: "green",
      reason:
        "Ürüne tat ve koku profilini veren aroma bileşenidir; izin verilen düzeylerde genel tüketimde güvenlidir.",
    };
  }

  return {
    level: "green",
    reason:
      "Temel doğal/besleyici bileşendir; genel tüketimde güvenli kabul edilir.",
  };
}

export function getBeverageOverallTrafficLight(
  product: BeverageProduct
): ClassifiedItem {
  if (product.verificationStatus === "Ambalaj Kontrolü Gerekli") {
    return {
      level: "red",
      reason:
        "Ambalaj kontrolü gerekli: Seri ve şişeye göre değerler değişebildiği için etiket kontrolü önerilir (otomatik olarak zararlı olduğu anlamına gelmez).",
    };
  }

  const hasRedECode = product.eCodes.some(
    (code) => E_CODE_DICTIONARY[code]?.trafficLight === "red"
  );
  const sugar100 = getSugarPer100Ml(product);
  const hasHighSugar = sugar100 !== null && sugar100 > 8;

  if (hasRedECode || hasHighSugar) {
    const reasons: string[] = [];
    if (hasHighSugar && sugar100 !== null) {
      reasons.push(
        `yüksek şeker içeriği (~${sugar100.toFixed(1).replace(".", ",")} g/100 mL)`
      );
    }
    const redCodes = product.eCodes.filter(
      (c) => E_CODE_DICTIONARY[c]?.trafficLight === "red"
    );
    if (redCodes.length > 0) {
      reasons.push(`${redCodes.join(", ")} özel sağlık uyarısı`);
    }
    return {
      level: "red",
      reason: `Özel dikkat notu içerir: ${reasons.join(" ve ")}.`,
    };
  }

  const hasYellowECode = product.eCodes.some(
    (code) => E_CODE_DICTIONARY[code]?.trafficLight === "yellow"
  );
  const hasYellowNutrition = product.nutrition.some(
    (m) => classifyNutritionMetric(m, product).level === "yellow"
  );
  const hasYellowIngredient = product.ingredients.some(
    (ing) => classifyIngredientItem(ing, product).level === "yellow"
  );

  if (hasYellowECode || hasYellowNutrition || hasYellowIngredient) {
    return {
      level: "yellow",
      reason:
        "İzin verilen düzeylerde güvenli olmakla birlikte miktar, asitlik, tatlandırıcı veya kişisel hassasiyet (laktoz/kafein/tuz) notu içerir.",
    };
  }

  return {
    level: "green",
    reason:
      "Düşük şekerli veya şekersiz, katkısız / genel tüketimde güvenli bileşenlerden oluşan sade profildir.",
  };
}
