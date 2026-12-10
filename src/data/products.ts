export interface Product {
  id: string;
  name: string;
  category: string;
  shortDesc: string;
  details: string;
  usage: string;
  image: string;
  badge?: string;
}

export const WHATSAPP_NUMBER = "252615000000";

export const PRODUCTS: Product[] = [
  {
    id: "prod-2",
    name: "Titan Gel Gold (100% Original)",
    category: "Daryeelka Gaarka ah",
    shortDesc:
      "Titan Gel Gold oo tayo sare leh — xoojiye dabiici ah oo loogu talagalay kalsoonida iyo tamarta ragga.",
    details:
      "Titan Gel Gold waa nooca ugu tayada sarreeya ee Titan Gel. Waxaa lagu diyaariyey maaddooyin dabiici ah oo si degdeg ah u shaqeeya, jirkana si fudud u dhex gala isagoo aan lahayn wax dhibaato ah.",
    usage:
      "Mari maalintii hal mar ama laba jeer si joogto ah, si tartiib ah u duug ilaa uu ka dhex galo.",
    image: "/images/titan-gel-gold.jpg",
    badge: "100% Original",
  },
  {
    id: "prod-3",
    name: "Largo King Size Super-Form (Made in Germany)",
    category: "Daryeelka Gaarka ah",
    shortDesc:
      "Kareemka caanka ah ee Largo oo lagu farsameeyey Jarmalka — natiijo la hubiyey iyo tayo sare.",
    details:
      "Largo Original Formula (King Size Super-Form) waa kareem tayo sare leh oo Made in Germany ah. Waxaa loogu talagalay kor u qaadista tayada, xoogga, iyo kalsoonida.",
    usage:
      "Mari qayb yar maalin walba, si tartiib ah u duug muddo kooban sida ku qoran tilmaamaha.",
    image: "/images/largo-cream.jpg",
    badge: "Made in Germany",
  },
  {
    id: "prod-4",
    name: "Titan Gel — Special Edition",
    category: "Daryeelka Gaarka ah",
    shortDesc:
      "Titan Gel asalka ah ee baakadda madow iyo casaan — waxtar degdeg ah iyo kalsooni buuxda.",
    details:
      "Titan Gel Special Gel waa mid ka mid ah alaabta loogu dalabka badan yahay. Waxay ka kooban tahay dhir dabiici ah oo kordhisa dareenka, xoogga, iyo raaxada.",
    usage:
      "Isticmaal maalin kasta hal mar, si nadiif ah u mari oo u duug dhowr daqiiqo.",
    image: "/images/titan-gel-original.jpg",
    badge: "Ugu Dalabka Badan",
  },
  {
    id: "prod-5",
    name: "Titan Gel — Bigger Size Longjack",
    category: "Daryeelka Gaarka ah",
    shortDesc:
      "Titan Gel oo lagu xoojiyey Longjack — awood dheeraad ah iyo adkaysi waara.",
    details:
      "Titan Gel Longjack Formula waxay isku dartaa tayada Titan Gel iyo xoogga geedka Longjack, iyadoo bixisa tamar dheeraad ah iyo natiijo muuqata.",
    usage:
      "Mari maalin walba si joogto ah si aad u hesho natiijo buuxda.",
    image: "/images/titan-gel-pro.jpg",
    badge: "Xulasho Sare",
  },
  {
    id: "prod-6",
    name: "VIGA 1 Million Strong Delay Spray (45ml)",
    category: "Daryeelka Gaarka ah",
    shortDesc:
      "Buufiska caanka ah ee VIGA Strong oo leh Vitamin E — Made in Germany, tayo la hubiyey.",
    details:
      "VIGA 1 Million Strong (45ml) waa buufis tayo sare leh oo lagu farsameeyey Jarmalka, kuna xoojisan Vitamin E. Waxaa loogu talagalay adkaysi dheeraad ah iyo kalsooni buuxda.",
    usage:
      "Buufi 1-2 jeer 10-15 daqiiqo ka hor, isticmaal dibadda oo keliya.",
    image: "/images/viga-spray.jpg",
    badge: "Made in Germany",
  },
  {
    id: "prod-7",
    name: "Eros Spray Lidocaine (14ml)",
    category: "Daryeelka Gaarka ah",
    shortDesc:
      "Buufiska Eros Original (14ml) — yareeya dareenka xad-dhaafka ah, fudud oo waxtar leh.",
    details:
      "Eros Spray (14ml) waa buufis caan ah oo tayo sare leh, loogu talagalay xakamaynta iyo adkaysiga. Dhalo yar oo sahlan in la qaato.",
    usage:
      "Buufi wax yar 10 daqiiqo ka hor intaadan u baahan.",
    image: "/images/eros-spray.jpg",
    badge: "100% Original",
  },
  {
    id: "prod-8",
    name: "Q7 Gold Bitkisel Karışımlı Macun (240g)",
    category: "Malab & Dhir Dabiici ah",
    shortDesc:
      "Macjuunka dabiiciga ah ee Q7 Gold (240g) — isku-darka dhirta iyo malabka ee tamarta iyo firfircoonida.",
    details:
      "Q7 Gold Bitkisel Karışımlı Macun waa malab iyo dhir dabiici ah oo la isku daray (240 Gr). Waxay kordhisaa tamarta jirka, firfircoonida, iyo adkaysiga.",
    usage:
      "Qaado hal qaado oo yar (teaspoon) maalin walba ama 30-45 daqiiqo ka hor.",
    image: "/images/q7-macun.jpg",
    badge: "VIP Quality",
  },
  {
    id: "prod-9",
    name: "Q7 Gold Wonderfull Honey (VIP)",
    category: "Malab & Dhir Dabiici ah",
    shortDesc:
      "Malabka VIP ee Q7 Gold Wonderfull Honey — tamar degdeg ah iyo dhadhan dabiici ah.",
    details:
      "Q7 Gold Wonderfull Honey waa baakad VIP ah oo ka kooban malab saafi ah iyo dhir dabiici ah oo loogu talagalay kor u qaadista tamarta iyo niyadda.",
    usage:
      "Hal xabbo (sachet) qaado 30 daqiiqo ka hor, kuna cab biyo diirran ama caadi ah.",
    image: "/images/q7-honey.jpg",
    badge: "VIP",
  },
];
