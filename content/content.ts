// ============================================================
// ALL site content lives in this one file.
// Real bilingual (VI/EN) content for Nguyen Dinh Duc ("Duc Nguyen").
// ============================================================
import rawDims from "./dims.json";

const dims = rawDims as unknown as Record<string, [number, number]>;

export type Pic = { src: string; w: number; h: number };
export const pic = (src: string): Pic => {
  const d = dims[src] ?? [1200, 1600];
  return { src, w: d[0], h: d[1] };
};

// bilingual string pair — rendered via <T value={...} /> (visible JSX
// content) or the pickLang(lang, value) helper (raw strings: alt text,
// captions, etc.) — see components/T.tsx and components/LangProvider.tsx
export type Bilingual = { en: string; vi: string };

// ---------- site chrome (every visible string is editable here) ----------
export const site = {
  name: "Duc Nguyen",
  // plain strings: identical in both languages (already English terms /
  // a stylized all-caps line), so they don't need a Bilingual wrapper
  footerExpertise: "Brand Strategy · Campaign Execution · Content Direction · AI Workflow",
  footerCopyright: "© 2026 NGUYEN DINH DUC — PERSONAL PORTFOLIO · BRAND MARKETING · CAMPAIGN · CONTENT · AI WORKFLOW",
  footerDisclaimer: {
    en: "This site was built end-to-end through AI-assisted development in VS Code — vibe-coded, basically.",
    vi: "Toàn bộ trang này được xây dựng từ đầu đến cuối với sự hỗ trợ của AI ngay trong VS Code — nói nôm na là 'vibe-coded'.",
  } as Bilingual,
  nav: { work: "work", play: "more", inspiration: "inspiration" },
  labels: {
    projects: "Projects",
    art: "Social Content",
    sketchbook: "Sketchbook",
    photography: "Media Production",
    events: "Event Management",
    ads: "Digital Ads / Performance",
    experiments: "Experiments",
  },
};

// ---------- about ----------
export const about = {
  eyebrow: {
    en: "Brand Marketing & Integrated Communications Lead",
    vi: "Brand Marketing & Integrated Communications Lead",
  } as Bilingual,
  headshot: pic("/photos/01-headshot/01-headshot.webp"),
  // paragraph segments; segments with href render as bolded links
  bio: [
    {
      text: {
        en: "I am Nguyen Dinh Duc - a Brand Marketing & Integrated Communications Lead with 6+ years of experience building brands, launching campaigns, and developing marketing systems for multi-industry businesses.",
        vi: "Tôi là Nguyễn Đình Đức - Brand Marketing & Integrated Communications Lead với hơn 6 năm xây dựng thương hiệu, triển khai chiến dịch và phát triển hệ thống marketing cho doanh nghiệp đa ngành.",
      },
    },
    {
      text: {
        en: "Starting from a Civil Engineering background, I moved into marketing while still at university — beginning with agency work and event production, then gradually growing into brand strategy and campaign execution.",
        vi: "Xuất phát từ ngành Kỹ sư Xây dựng, tôi chuyển hướng sang marketing từ những ngày còn trên giảng đường — bắt đầu từ agency, event production, rồi dần đi sâu vào brand strategy và campaign execution.",
      },
    },
    {
      text: {
        en: "Across 6+ years in agency, in-house, and multi-brand group environments, I have focused on one thing: connecting brand strategy with real business outcomes — from idea to execution, from direction to numbers. Based in Hanoi, Vietnam.",
        vi: "Hơn 6 năm làm việc với các mô hình agency, in-house và multi-brand group, tôi tập trung vào một điều: kết nối chiến lược thương hiệu với kết quả kinh doanh thực tế — từ ý tưởng đến triển khai, từ định hướng đến con số. Hiện sống tại Hà Nội, Việt Nam.",
      },
    },
  ] as { text: Bilingual; href?: string }[],
  socials: [
    { type: "linkedin", label: "LinkedIn", href: "https://linkedin.com/in/nguyen-dinh-duc" },
    { type: "email", label: "Email", href: "mailto:ducnd.langmaster@gmail.com" },
  ] as { type: "linkedin" | "email"; label: string; href: string }[],
};

// ---------- about: stats ----------
export type Stat = { number: string; label: Bilingual };
export const stats: Stat[] = [
  { number: "6+", label: { en: "Years of experience", vi: "Năm kinh nghiệm" } },
  { number: "30+", label: { en: "Brands collaborated with", vi: "Thương hiệu hợp tác" } },
  { number: "4B+", label: { en: "Largest budget managed (VND)", vi: "Ngân sách lớn nhất (VNĐ)" } },
  { number: "12", label: { en: "Largest team led", vi: "Quy mô team dẫn dắt" } },
];

// ---------- about: core capabilities ----------
export const capabilitiesLabel: Bilingual = { en: "Core Capabilities", vi: "Năng lực cốt lõi" };
export type CapabilityGroup = { title: Bilingual; items: Bilingual[] };
export const capabilities: CapabilityGroup[] = [
  {
    title: { en: "Leadership & Team Management", vi: "Leadership & Team Management" },
    items: [
      { en: "Directly managed a 9-person Marketing team at Ladi Group", vi: "Quản lý trực tiếp team Marketing 9 người tại Ladi Group" },
      { en: "Led a 12-person Brand Marketing and E-commerce team at Bell Home", vi: "Dẫn dắt team Brand Marketing và E-commerce 12 người tại Bell Home" },
      { en: "Managed the Media & Online Content scope at UKG", vi: "Quản lý phạm vi Media & Online Content tại UKG" },
      { en: "Assignment, onboarding, training, and performance review", vi: "Phân công, onboarding, đào tạo và đánh giá hiệu suất" },
    ],
  },
  {
    title: { en: "Planning & Budget Control", vi: "Planning & Budget Control" },
    items: [
      { en: "Annual / quarterly / monthly marketing planning", vi: "Kế hoạch marketing năm / quý / tháng" },
      { en: "Full-funnel plans for existing and new products", vi: "Full-funnel plan cho sản phẩm cũ và mới" },
      { en: "Building and controlling budget, cost, and ROI", vi: "Lập và kiểm soát ngân sách, chi phí, ROI" },
      { en: "Product workflow & go-to-market strategy", vi: "Product workflow & go-to-market strategy" },
    ],
  },
  {
    title: { en: "Research & Growth", vi: "Research & Growth" },
    items: [
      { en: "Market and competitor research", vi: "Nghiên cứu thị trường và đối thủ" },
      { en: "Customer behavior and sales data analysis", vi: "Phân tích hành vi khách hàng và dữ liệu bán hàng" },
      { en: "Coordinating with Sales on revenue-driving programs", vi: "Phối hợp Sales xây chương trình thúc đẩy doanh số" },
      { en: "E-commerce, social commerce, and campaign optimization", vi: "E-commerce, social commerce và tối ưu chiến dịch" },
    ],
  },
  {
    title: { en: "Integrated Execution", vi: "Integrated Execution" },
    items: [
      { en: "TVC, POSM, Billboard, Trade & Packaging", vi: "TVC, POSM, Billboard, Trade & Packaging" },
      { en: "Distributor events and experiences for 100–500 guests", vi: "Sự kiện nhà phân phối và trải nghiệm 100–500 khách" },
      { en: "Creative briefs, proposals, timelines, and results reporting", vi: "Creative brief, proposal, timeline và báo cáo kết quả" },
      { en: "Coordinating with Sales, Design, Production, Media & Finance", vi: "Phối hợp Sales, Design, Production, Media & Finance" },
    ],
  },
];

// ---------- about: testimonials ----------
export const testimonialsLabel: Bilingual = { en: "Testimonials", vi: "Đánh giá" };
export type Testimonial = { quote: Bilingual; name: Bilingual; role: Bilingual };
export const testimonials: Testimonial[] = [
  {
    quote: {
      en: "Duc is a young marketer who combines strategic thinking with detailed execution ability. During his time at UKG, Duc demonstrated strong team management, the ability to run large campaigns, and a close focus on business results.",
      vi: "Đức là một marketer trẻ có khả năng kết hợp giữa tư duy chiến lược và năng lực thực thi chi tiết. Trong quá trình làm việc tại UKG, Đức cho thấy khả năng quản lý đội nhóm, triển khai chiến dịch lớn và theo sát kết quả kinh doanh.",
    },
    name: { en: "Ms. Duong Hoai Thu", vi: "Ms. Dương Hoài Thu" },
    role: { en: "Marketing Department Head · UKG", vi: "Trưởng Phòng Marketing · UKG" },
  },
  {
    quote: {
      en: "Working with Duc at Ladi Group, I valued his ability to grasp business goals quickly and his clear marketing direction. Duc didn't just build plans — he stayed close to execution, coordinated the team, and turned brand direction into real operations.",
      vi: "Làm việc cùng Đức tại Ladi Group, tôi đánh giá cao khả năng nắm bắt mục tiêu kinh doanh nhanh và tư duy marketing có định hướng rõ ràng. Đức không chỉ xây dựng kế hoạch mà còn theo sát quá trình triển khai, phối hợp đội ngũ và đưa định hướng thương hiệu vào vận hành thực tế.",
    },
    name: { en: "Ms. Ngoc Dang", vi: "Ms. Ngọc Đặng" },
    role: { en: "Chief Operating Officer · Ladi Group", vi: "Giám Đốc Vận Hành · Ladi Group" },
  },
];

// ---------- brands worked with (home, between hero and projects) ----------
// proper nouns — identical in both languages, so a plain string[] (no
// Bilingual wrapper) is enough; only the section heading needs translation
export const brandsLabel: Bilingual = { en: "Brands I've Worked With", vi: "Thương hiệu đã hợp tác" };
export const brands: string[] = [
  "Bellhome", "BIDV", "Colgate", "Cooken", "Coteccons", "Kalite", "Unie", "Hasuta",
  "Himalaya", "KFC", "Keppel", "Kingsmen", "Louis Vuitton", "Lazada", "RedBull",
  "Samsung", "Shopee", "TikTok", "UKG", "VPBank", "Vifon", "Vincom",
  "Vinhomes Smart City", "Acecook", "Da Lat Hasfarm", "Hennessy", "Lotteria",
  "Omachi", "Pho De Nhat", "Van Don", "VinFast", "Vinhomes",
];

// ---------- projects (order matches the home grid) ----------
export type Project = {
  slug: string;
  title: Bilingual;
  year: string;
  tag: Bilingual;
  // short role label for the sketchbook hover card — only set on the 4
  // projects that also appear in the hero sketchbook
  role?: Bilingual;
  body: Bilingual[];
  list?: string[];
  images: Pic[];
  // case-study sections rendered after the intro — edit the writing here
  study?: { heading: Bilingual; body: Bilingual[] }[];
  links?: { label: string; href: string }[];
  // X post embedded in place of the in-page hero image (video posts keep
  // audio); the home-row thumbnail still comes from rowOf (sketchbook
  // hero for Selected Works, images[0] for playProjects, which have none)
  tweet?: string;
};

// Numbered folder prefixes under public/photos/ — kept as a lookup so the
// image-staging folders can be numbered (01-, 02-, ...) for easy drag-in
// while these helpers still address them by slug.
const selectedWorkNum: Record<string, string> = {
  "wolfoo-bellhome": "01-wolfoo-bellhome",
  "ladi-group": "02-ladi-group",
  "kalite-kl530": "03-kalite-kl530",
  "cooken-agency": "04-cooken-agency",
};
const additionalProjectNum: Record<string, string> = {
  "vinfast-emobility": "01-vinfast-emobility",
  "pho-de-nhat": "02-pho-de-nhat",
  "dalat-hasfarm": "03-dalat-hasfarm",
  "lazada-sale-video": "04-lazada-sale-video",
  "van-don-sea-village": "05-van-don-sea-village",
  "catier-pet-food": "06-catier-pet-food",
};

// exts lets a project mix real photos (.webp) with remaining placeholder
// slots (.svg) — index i in exts overrides the extension for image 0{i+1}.
const imgs = (slug: string, n: number, exts: string[] = []) =>
  Array.from({ length: n }, (_, i) => pic(`/photos/03-selected-works/${selectedWorkNum[slug]}/0${i + 1}.${exts[i] ?? "svg"}`));
const playImgs = (slug: string, n: number, exts: string[] = []) =>
  Array.from({ length: n }, (_, i) => pic(`/photos/04-additional-projects/${additionalProjectNum[slug]}/0${i + 1}.${exts[i] ?? "svg"}`));

export const projects: Project[] = [
  {
    slug: "wolfoo-bellhome",
    title: { en: "Wolfoo x Bell Home", vi: "Wolfoo x Bell Home" },
    year: "2025",
    tag: { en: "Product Launch & GTM", vi: "Ra mắt sản phẩm" },
    role: { en: "Brand Marketing Lead", vi: "Brand Marketing Lead" },
    body: [
      {
        en: "Role: Brand Marketing Lead · 12 people · VND 150M/month · Mother & Baby · FMCG",
        vi: "Vai trò: Brand Marketing Lead · 12 người · 150 triệu/tháng · Mẹ & bé · FMCG",
      },
      {
        en: "Bell Home needed to launch a mother-and-baby product line in a crowded market where trust and channel coverage shaped trial speed. I led a 12-person Brand Marketing and E-commerce team, building the go-to-market plan across content production, KOL/KOC, livestream, retail activation, TikTok Shop, and Shopee. The product line recorded around VND 8B in all-channel revenue in the launch month, alongside retail activations that reached an estimated 100,000 visitors.",
        vi: "Bell Home cần ra mắt dòng sản phẩm mẹ và bé trong một thị trường nhiều lựa chọn, nơi niềm tin thương hiệu và độ phủ kênh bán quyết định tốc độ thử mua. Tôi dẫn dắt team Brand Marketing và E-commerce 12 người, lập kế hoạch go-to-market, phối hợp sản xuất nội dung, KOL/KOC, livestream, retail activation và các kênh TikTok Shop, Shopee. Dòng sản phẩm ghi nhận khoảng 8 tỷ đồng doanh thu toàn kênh trong tháng ra mắt, trong bối cảnh chương trình retail activation tiếp cận ước tính 100.000 lượt khách.",
      },
    ],
    study: [
      {
        heading: { en: "The Problem", vi: "Bài toán đặt ra" },
        body: [
          {
            en: "Bell Home needed to launch a mother-and-baby product line in a crowded market where brand trust and channel coverage determined how fast trial happened.",
            vi: "Bell Home cần ra mắt dòng sản phẩm mẹ và bé trong một thị trường nhiều lựa chọn, nơi niềm tin thương hiệu và độ phủ kênh bán quyết định tốc độ thử mua.",
          },
          {
            en: "The challenge wasn't just running a nice-looking campaign — it was connecting product, sales channels, retail activation, and commerce content into one launch with enough force behind it.",
            vi: "Bài toán không chỉ là tạo một đợt truyền thông đẹp, mà là kết nối sản phẩm, kênh bán, retail activation và nội dung thương mại thành một nhịp ra mắt đủ lực.",
          },
        ],
      },
      {
        heading: { en: "What I Did", vi: "Tôi đã làm gì?" },
        body: [
          {
            en: "Led a 12-person Brand Marketing and E-commerce team, built the go-to-market plan, and assigned each channel a role against awareness, trial, and sales targets.",
            vi: "Dẫn dắt team Brand Marketing và E-commerce 12 người, lập kế hoạch go-to-market và phân vai từng kênh theo mục tiêu nhận diện, thử mua và bán hàng.",
          },
          {
            en: "Coordinated content production, KOL/KOC, livestream, retail activation, TikTok Shop, and Shopee, while managing a marketing budget of around VND 150M/month.",
            vi: "Phối hợp sản xuất nội dung, KOL/KOC, livestream, retail activation, TikTok Shop và Shopee; đồng thời kiểm soát ngân sách marketing khoảng 150 triệu đồng/tháng.",
          },
          {
            en: "Connected in-store activity with online content so brand trust and purchase demand were pushed together during the launch period.",
            vi: "Kết nối hoạt động tại điểm bán với nội dung online để brand trust và nhu cầu mua hàng cùng được đẩy trong giai đoạn launch.",
          },
        ],
      },
      {
        heading: { en: "Results", vi: "Kết quả cụ thể" },
        body: [
          {
            en: "The product line recorded around VND 8B in all-channel revenue in the launch month.",
            vi: "Dòng sản phẩm ghi nhận khoảng 8 tỷ đồng doanh thu toàn kênh trong tháng ra mắt.",
          },
          {
            en: "Retail activation reached an estimated 100,000 visitors.",
            vi: "Retail activation tiếp cận ước tính 100.000 lượt khách.",
          },
          {
            en: "Established a case that demonstrates go-to-market capability for new products, not just running social or ads in isolation.",
            vi: "Thiết lập được case thể hiện năng lực go-to-market cho sản phẩm mới, không chỉ vận hành social hay ads rời rạc.",
          },
        ],
      },
      {
        heading: { en: "What I Learned", vi: "Tôi học được gì?" },
        body: [
          {
            en: "When launching a mother-and-baby product, brand trust needs to be built at the same time as the sales channel.",
            vi: "Khi launch sản phẩm mẹ và bé, niềm tin thương hiệu cần được xây cùng lúc với kênh bán.",
          },
          {
            en: "Revenue results should be framed as all-channel results within the launch context, rather than attributing the entire impact to marketing alone.",
            vi: "Kết quả doanh thu nên được trình bày là kết quả toàn kênh trong bối cảnh launch, tránh nhận toàn bộ tác động cho riêng marketing.",
          },
          {
            en: "A strong launch needs team, content, trade, and e-commerce running on one plan instead of each part optimizing on its own.",
            vi: "Một launch mạnh cần team, nội dung, trade và e-commerce chạy cùng một kế hoạch thay vì từng phần tự tối ưu.",
          },
        ],
      },
    ],
    images: imgs("wolfoo-bellhome", 5, ["webp", "webp", "webp", "webp", "webp"]),
  },
  {
    slug: "ladi-group",
    title: { en: "Ladi Group", vi: "Ladi Group" },
    year: "2025",
    tag: { en: "Marketing Operations", vi: "Vận hành Marketing" },
    role: { en: "Marketing Lead", vi: "Marketing Lead" },
    body: [
      {
        en: "Role: Marketing Lead · 2025–2026 · Travel · Agency · Real estate",
        vi: "Vai trò: Marketing Lead · 2025–2026 · Du lịch · Agency · BĐS",
      },
      {
        en: "Ladi Group is a multi-sector ecosystem spanning agency services, staycation, real estate, and homestay, built from a strong agency foundation into a broader portfolio. As Marketing Lead reporting directly to the CEO, I set up one marketing operating system across planning, content direction, sales enablement, workflow, and an estimated VND 200M monthly budget. The system supported expansion to 10 operated units in six months, with average revenue growth of around 10% MoM during the development period.",
        vi: "Ladi Group là hệ sinh thái đa ngành từ agency, staycation, bất động sản đến homestay, thành lập từ năm 2023 và mở rộng từ thế mạnh agency sang các nhánh kinh doanh mới. Với vai trò Marketing Lead báo cáo trực tiếp CEO, tôi thiết lập hệ vận hành marketing thống nhất: planning, content direction, sales enablement, workflow và ngân sách khoảng 200 triệu đồng/tháng. Hệ thống này hỗ trợ mở rộng danh mục lên 10 đơn vị vận hành trong 6 tháng, với doanh thu tăng trưởng trung bình khoảng 10% MoM trong giai đoạn phát triển.",
      },
    ],
    study: [
      {
        heading: { en: "The Problem", vi: "Bài toán" },
        body: [
          {
            en: "Ladi Group was growing multiple business lines with different customer needs. The challenge was creating one brand system clear enough to connect the whole ecosystem without making each business line feel the same.",
            vi: "Ladi Group phát triển nhiều nhánh kinh doanh với nhu cầu khách hàng khác nhau. Bài toán là tạo một hệ thương hiệu chung đủ rõ để kết nối toàn bộ hệ sinh thái nhưng không làm các nhánh trở nên giống nhau.",
          },
        ],
      },
      {
        heading: { en: "What I Did", vi: "Tôi đã làm gì?" },
        body: [
          {
            en: "Directed and planned marketing for the entire ecosystem, reporting directly to the CEO.",
            vi: "Định hướng và lập kế hoạch marketing cho toàn hệ sinh thái; báo cáo trực tiếp Tổng Giám đốc.",
          },
          {
            en: "Built and controlled the marketing budget by year, quarter, and month to optimize cost and campaign effectiveness.",
            vi: "Lập và kiểm soát ngân sách marketing theo năm, quý và tháng nhằm tối ưu chi phí và hiệu quả chiến dịch.",
          },
          {
            en: "Directly managed a 9-person Marketing team: assignments, onboarding, training, and periodic performance review.",
            vi: "Quản lý trực tiếp team Marketing 9 người: phân công, onboarding, đào tạo và đánh giá hiệu suất định kỳ.",
          },
          {
            en: "Researched the market, customer behavior, industry reports, and sales data to adjust communications and product positioning.",
            vi: "Nghiên cứu thị trường, hành vi khách hàng, báo cáo ngành và dữ liệu bán hàng để điều chỉnh truyền thông và định vị sản phẩm.",
          },
          {
            en: "Coordinated with Sales to build sales-driving programs; led new product development, managing product workflow and go-to-market strategy.",
            vi: "Phối hợp Sales xây chương trình thúc đẩy doanh số; dẫn dắt phát triển sản phẩm mới, quản lý product workflow và go-to-market strategy.",
          },
          {
            en: "Ran marketing for customers, investors, and contractors, and expanded the network of travel, hotel, and bar partners in Hanoi.",
            vi: "Triển khai marketing cho khách hàng, chủ đầu tư, nhà thầu và mở rộng mạng lưới đối tác du lịch, khách sạn, bar tại Hà Nội.",
          },
        ],
      },
      {
        heading: { en: "Results", vi: "Kết quả cụ thể" },
        body: [
          {
            en: "Supported expanding Ladi's portfolio to 10 operating units in 6 months.",
            vi: "Hỗ trợ mở rộng danh mục Ladi lên 10 đơn vị vận hành trong 6 tháng.",
          },
          {
            en: "Revenue grew by an average of around 10% MoM during the system's development period.",
            vi: "Doanh thu tăng trưởng trung bình khoảng 10% MoM trong giai đoạn phát triển hệ thống.",
          },
          {
            en: "Established a brand framework that helped the business lines communicate more consistently.",
            vi: "Thiết lập khung thương hiệu giúp các nhánh giao tiếp nhất quán hơn.",
          },
          {
            en: "Expanded touchpoints through the travel and hospitality partner network in Hanoi.",
            vi: "Mở rộng các điểm chạm thông qua mạng lưới đối tác du lịch và hospitality tại Hà Nội.",
          },
        ],
      },
      {
        heading: { en: "What I Learned", vi: "Tôi học được gì?" },
        body: [
          {
            en: "An ecosystem needs shared brand principles but must give each business line enough room to fit its own customers.",
            vi: "Một hệ sinh thái cần nguyên tắc thương hiệu chung nhưng phải cho từng nhánh đủ không gian để phù hợp khách hàng riêng.",
          },
          {
            en: "Sustainable marketing growth depends directly on product and service operating capability.",
            vi: "Tăng trưởng marketing bền vững phụ thuộc trực tiếp vào năng lực vận hành sản phẩm và dịch vụ.",
          },
          {
            en: "Clear resource allocation helps balance short-term revenue goals with long-term brand building.",
            vi: "Phân bổ nguồn lực rõ giúp cân bằng mục tiêu doanh thu ngắn hạn với việc xây thương hiệu dài hạn.",
          },
        ],
      },
    ],
    images: imgs("ladi-group", 5, ["webp", "webp", "webp", "webp", "webp"]),
  },
  {
    slug: "kalite-kl530",
    title: { en: "Kalite KL530/KL531", vi: "Kalite KL530/KL531" },
    year: "2023",
    tag: { en: "Product Marketing", vi: "Product Marketing" },
    role: { en: "Product Marketing", vi: "Product Marketing" },
    body: [
      {
        en: "Role: Product Marketing · +20% total channel · +25% online YoY · Home appliances",
        vi: "Vai trò: Product Marketing · +20% toàn kênh · +25% online YoY · Gia dụng",
      },
      {
        en: "KL530/KL531 needed stronger summer sales in a slow-juicer category where health benefits were familiar but differentiation was harder. I built the product communication direction around health benefits and developed multi-channel content, POSM, e-commerce assets, and dealer-support materials. Across three months, the product line grew by around 20% in all-channel revenue and 25% in online revenue versus the same period in the previous year.",
        vi: "KL530/KL531 cần tăng lực bán trong mùa hè, khi khách hàng quan tâm đến sức khỏe nhưng thị trường máy ép chậm đã có nhiều lựa chọn tương tự. Tôi xây hướng truyền thông sản phẩm xoay quanh lợi ích sức khỏe, phát triển nội dung đa kênh, POSM, e-commerce asset và tài liệu hỗ trợ hệ thống đại lý. Trong ba tháng triển khai, dòng sản phẩm tăng khoảng 20% doanh thu toàn kênh và 25% doanh thu online so với cùng kỳ năm trước.",
      },
    ],
    study: [
      {
        heading: { en: "The Problem", vi: "Bài toán" },
        body: [
          {
            en: "KL530/KL531 needed stronger summer sales in a slow-juicer category where health benefits were familiar but the market already had many similar options.",
            vi: "KL530/KL531 cần tăng lực bán trong mùa hè, khi khách hàng quan tâm đến sức khỏe nhưng thị trường máy ép chậm đã có nhiều lựa chọn tương tự.",
          },
          {
            en: 'The challenge was clarifying the product\'s purchase reason without conflating this result with Kalite\'s Tet campaign, "No Oil, More Wealth" (Không Dầu thì Sẽ Giàu).',
            vi: 'Thách thức là làm rõ lý do mua của sản phẩm mà không gộp nhầm kết quả này với campaign Tết "Không Dầu thì Sẽ Giàu".',
          },
        ],
      },
      {
        heading: { en: "What I Did", vi: "Tôi đã làm gì?" },
        body: [
          {
            en: "Built the product communication direction around health benefits, summer usage habits, and the slow juicer's role in the household.",
            vi: "Xây hướng truyền thông sản phẩm xoay quanh lợi ích sức khỏe, thói quen sử dụng mùa hè và vai trò của máy ép chậm trong gia đình.",
          },
          {
            en: "Developed multi-channel content, POSM, e-commerce assets, and dealer-support materials so the message stayed consistent both online and offline.",
            vi: "Phát triển nội dung đa kênh, POSM, e-commerce asset và tài liệu hỗ trợ hệ thống đại lý để thông điệp nhất quán ở cả online và offline.",
          },
          {
            en: "Tracked performance over three months to adjust how benefits were emphasized and which sales channels to prioritize.",
            vi: "Theo dõi hiệu quả trong giai đoạn ba tháng để điều chỉnh cách nhấn lợi ích sản phẩm và ưu tiên kênh bán.",
          },
        ],
      },
      {
        heading: { en: "Results", vi: "Kết quả cụ thể" },
        body: [
          {
            en: "All-channel revenue for the KL530/KL531 line grew by around 20% over three months versus the same period the previous year.",
            vi: "Doanh thu toàn kênh của dòng KL530/KL531 tăng khoảng 20% trong ba tháng so với cùng kỳ năm trước.",
          },
          {
            en: "Online revenue grew by around 25% over the same period year-over-year.",
            vi: "Doanh thu online tăng khoảng 25% trong cùng giai đoạn so với cùng kỳ năm trước.",
          },
          {
            en: "This case added product marketing and e-commerce growth capability, kept separate from Kalite's Tet campaign.",
            vi: "Case này bổ sung năng lực product marketing và e-commerce growth, tách riêng khỏi campaign Tết của Kalite.",
          },
        ],
      },
      {
        heading: { en: "What I Learned", vi: "Tôi học được gì?" },
        body: [
          {
            en: "A product line stands out more when benefit messaging, sales assets, and the dealer system all run on the same logic.",
            vi: "Một dòng sản phẩm có thể nổi bật hơn khi thông điệp lợi ích, asset bán hàng và hệ thống đại lý dùng chung một logic.",
          },
          {
            en: "When citing growth numbers, the measurement period and YoY comparison point should be stated clearly so a CMO or hiring manager can verify them easily.",
            vi: "Khi dùng số tăng trưởng, cần ghi rõ giai đoạn đo và mốc so sánh YoY để CMO hoặc nhà tuyển dụng dễ kiểm chứng.",
          },
          {
            en: "Don't merge two different campaigns just because they share a brand — the more distinct a portfolio's cases are, the more credible it is.",
            vi: "Không nên gộp hai campaign khác nhau chỉ vì cùng thương hiệu; portfolio càng tách bạch càng đáng tin.",
          },
        ],
      },
    ],
    images: imgs("kalite-kl530", 5, ["webp", "webp", "webp", "webp", "webp"]),
  },
  {
    slug: "cooken-agency",
    title: { en: "Cooken Agency", vi: "Cooken Agency" },
    year: "2021",
    tag: { en: "Agency & Proposal", vi: "Agency & Proposal" },
    role: { en: "Account / Creative Planner", vi: "Account / Creative Planner" },
    body: [
      {
        en: "Role: Account / Creative Planner · 20+ contracts · ~VND 6B/year · Agency · Proposal",
        vi: "Vai trò: Account / Creative Planner · 20+ hợp đồng · ~6 tỷ/năm · Agency · Proposal",
      },
      {
        en: "In an agency environment, the challenge was not only having ideas but turning fragmented briefs into proposals clear enough for client decisions. I contributed to proposals, presentations, creative direction, quotations, and scope alignment for social, KOL/KOC, livestream, production, and integrated campaigns. In one year, I supported pitching and closing 20+ contracts with a total value of around VND 6B, strengthening my ability to plan and stay close to execution.",
        vi: "Ở môi trường agency, bài toán không chỉ là có ý tưởng tốt mà còn phải biến brief rời rạc thành proposal đủ rõ để khách hàng ra quyết định. Tôi tham gia phát triển proposal, presentation, creative direction, báo giá và phạm vi triển khai cho các dự án social, KOL/KOC, livestream, production và campaign tích hợp. Trong một năm, tôi phối hợp pitching và chốt hơn 20 hợp đồng với tổng giá trị khoảng 6 tỷ đồng, tạo nền tảng cho năng lực vừa lên kế hoạch vừa bám execution.",
      },
    ],
    study: [
      {
        heading: { en: "The Problem", vi: "Bài toán" },
        body: [
          {
            en: "In an agency environment, the challenge wasn't only having good ideas — it was turning a fragmented brief into a proposal clear enough for the client to decide on.",
            vi: "Ở môi trường agency, bài toán không chỉ là có ý tưởng tốt mà còn phải biến brief rời rạc thành proposal đủ rõ để khách hàng ra quyết định.",
          },
          {
            en: "Clients needed to see the campaign logic, scope of work, cost, timeline, and delivery capability before committing budget.",
            vi: "Khách hàng cần nhìn thấy logic chiến dịch, phạm vi công việc, chi phí, timeline và năng lực triển khai trước khi cam kết ngân sách.",
          },
        ],
      },
      {
        heading: { en: "What I Did", vi: "Tôi đã làm gì?" },
        body: [
          {
            en: "Contributed to proposals, presentations, creative direction, quotations, and scope of work for social, KOL/KOC, livestream, production, and integrated campaign projects.",
            vi: "Tham gia phát triển proposal, presentation, creative direction, báo giá và phạm vi triển khai cho các dự án social, KOL/KOC, livestream, production và campaign tích hợp.",
          },
          {
            en: "Coordinated account, creative, production, and the client to turn initial requirements into a plan ready for pitching and execution.",
            vi: "Phối hợp account, creative, production và khách hàng để biến yêu cầu ban đầu thành kế hoạch có thể pitching và triển khai.",
          },
          {
            en: "Standardized how problems, solutions, deliverables, and timelines were presented so proposals were easier for decision-makers to read.",
            vi: "Chuẩn hóa cách trình bày vấn đề, giải pháp, deliverables và timeline để proposal dễ đọc hơn với người ra quyết định.",
          },
        ],
      },
      {
        heading: { en: "Results", vi: "Kết quả cụ thể" },
        body: [
          {
            en: "Over one year, supported pitching and closing 20+ contracts with a total value of around VND 6B.",
            vi: "Trong một năm, phối hợp pitching và chốt hơn 20 hợp đồng với tổng giá trị khoảng 6 tỷ đồng.",
          },
          {
            en: "Built hands-on experience in proposals, presentations, and client communication before moving deeper into in-house brand marketing.",
            vi: "Xây nền tảng thực chiến về proposal, presentation và client communication trước khi chuyển sâu sang brand marketing in-house.",
          },
          {
            en: "This case shows portfolio capability in internal persuasion, pitching ideas, and organizing resources for a BM/Marketing Lead role.",
            vi: "Case này giúp portfolio thể hiện năng lực BM/Marketing Lead ở phần thuyết phục nội bộ, pitching ý tưởng và tổ chức nguồn lực.",
          },
        ],
      },
      {
        heading: { en: "What I Learned", vi: "Tôi học được gì?" },
        body: [
          {
            en: "A good proposal has to let the client see the business decision, not just the creative idea.",
            vi: "Một proposal tốt phải làm khách hàng thấy được quyết định kinh doanh, không chỉ thấy ý tưởng sáng tạo.",
          },
          {
            en: "The clearer the presentation language, the less the quoting, scope, and execution process drifts from expectations.",
            vi: "Ngôn ngữ trình bày càng rõ thì quá trình báo giá, scope và execution càng ít lệch kỳ vọng.",
          },
          {
            en: "Agency experience helps a brand person understand briefs, manage partners, and defend good ideas more effectively.",
            vi: "Kinh nghiệm agency giúp người làm brand hiểu cách brief, quản lý đối tác và bảo vệ ý tưởng tốt hơn.",
          },
        ],
      },
    ],
    images: imgs("cooken-agency", 5, ["webp", "webp", "webp", "webp", "webp"]),
  },
];

// ---------- play: the non-design work (experiments, research, etc.) ----------
// detail pages stay at /work/[slug]; they list under /play and link back there
export const playProjects: Project[] = [
  {
    slug: "vinfast-emobility",
    title: { en: "VinFast — Integrated Product Awareness Campaign", vi: "VinFast — Chiến Dịch Truyền Thông Tích Hợp" },
    year: "2024–2025",
    tag: { en: "KOL/KOC, Events & Paid Media", vi: "KOL/KOC, Events & Paid Media" },
    body: [
      {
        en: "As Account / Creative Planner / Part-time Brand Executive / Booking, I built and ran an integrated campaign to grow awareness, recall, and interest in VinFast's VF2, VF3, LIMO Green, EVO Grande, EVO 200, and Motio — combining KOL/KOC, lifestyle content, launch events, livestream selling, content production, and Facebook/TikTok ads so each model showed up consistently on social, at events, and in everyday-use situations.",
        vi: "Trong vai trò Account / Creative Planner / Part-time Brand Executive / Booking, tôi xây dựng và triển khai chiến dịch truyền thông tích hợp nhằm tăng nhận biết, khả năng ghi nhớ và sự quan tâm với các dòng xe VinFast VF2, VF3, LIMO Green, EVO Grande, EVO 200 và Motio — kết hợp KOL/KOC, nội dung lifestyle, sự kiện ra mắt, livestream bán hàng, sản xuất nội dung và quảng cáo Facebook/TikTok để sản phẩm xuất hiện đồng bộ trên mạng xã hội, tại sự kiện và trong đời sống thực tế.",
      },
    ],
    study: [
      {
        heading: { en: "Communications Planning", vi: "Điều Phối Kế Hoạch Truyền Thông" },
        body: [
          {
            en: "Owned the overall communications plan for the product line-up: direction per model based on product traits and target audience, a phased rollout from awareness to consideration, coordination across KOL/KOC booking, events, livestream, content, and ads, and budget/timeline management across all parties — adjusting message and format as audience feedback came in.",
            vi: "Phụ trách kế hoạch truyền thông tổng thể cho danh mục xe: xác định hướng truyền thông theo từng dòng xe dựa trên đặc điểm sản phẩm và khách hàng mục tiêu, lên kế hoạch theo giai đoạn từ tạo nhận biết đến thúc đẩy tìm hiểu, phối hợp booking KOL/KOC, sự kiện, livestream, content và quảng cáo, quản lý ngân sách/tiến độ giữa các bên — điều chỉnh thông điệp và định dạng theo phản hồi thực tế.",
          },
        ],
      },
      {
        heading: { en: "KOL/KOC Booking", vi: "Booking Campaign KOL/KOC" },
        body: [
          {
            en: "Sourced and evaluated KOL/KOC by image fit, audience, and engagement, grouped by role (reach, product review, everyday-life content, event/livestream), then handled cost, usage rights, schedule, and creative briefs — favoring real daily-life contexts (commuting, school, city rides, meeting friends, errands, family use) over studio-only shots so each model felt native to the creator's own content style.",
            vi: "Tìm kiếm, đánh giá KOL/KOC theo hình ảnh, tệp khán giả và tương tác, phân nhóm theo vai trò (tạo độ phủ, review trải nghiệm, content đời thường, sự kiện/livestream), sau đó làm việc chi phí, quyền sử dụng nội dung, lịch đăng và creative brief — ưu tiên bối cảnh đời thực (đi làm, đi học, di chuyển trong thành phố, gặp bạn bè, mua sắm, gia đình) thay vì chỉ chụp studio, để nội dung tự nhiên đúng phong cách từng KOL/KOC.",
          },
        ],
      },
      {
        heading: { en: "Launch Events & Livestream Selling", vi: "Sự Kiện Ra Mắt & Livestream Bán Hàng" },
        body: [
          {
            en: "Planned launch events per model (concept, display area, engagement activities) and coordinated MC, KOL/KOC, sales, and technical teams, then repurposed event footage for Facebook/TikTok. Livestream was built as part of the campaign rather than a standalone activity — scripted to cover design, features, and real usage alongside live sales consulting, with content split across hosts and real-time Q&A handling.",
            vi: "Lên ý tưởng và kế hoạch sự kiện ra mắt theo từng dòng xe (concept, khu trưng bày, hoạt động tương tác), phối hợp MC, KOL/KOC, đội bán hàng và kỹ thuật, sau đó khai thác nội dung sự kiện cho Facebook/TikTok. Livestream được xây dựng như một phần của chiến dịch chứ không tách rời — kịch bản kết hợp giới thiệu thiết kế, tính năng, trải nghiệm sử dụng cùng tư vấn bán hàng trực tiếp, chia nội dung cho người dẫn và xử lý câu hỏi người xem theo thời gian thực.",
          },
        ],
      },
      {
        heading: { en: "Paid Media — Facebook & TikTok", vi: "Quảng Cáo Facebook & TikTok" },
        body: [
          {
            en: "Ran paid media behind model intros, KOL/KOC real-experience content, lifestyle videos, event recaps, and livestream cutdowns — phased from reach/views early on toward engagement and consideration, with audience setup, budget allocation, testing, and optimization based on real performance data.",
            vi: "Triển khai paid media cho video giới thiệu từng dòng xe, nội dung trải nghiệm từ KOL/KOC, video lifestyle, tổng hợp sự kiện và video cắt từ livestream — phân bổ theo giai đoạn, đầu tăng độ phủ/lượt xem, sau ưu tiên tương tác và tìm hiểu sản phẩm, cùng thiết lập đối tượng, phân bổ ngân sách, thử nghiệm và tối ưu theo dữ liệu thực tế.",
          },
        ],
      },
      {
        heading: { en: "Content Production", vi: "Content Production" },
        body: [
          {
            en: "Built the core content system behind the whole campaign — big idea and visual direction, a content line per model, scripts for short/experience/intro videos, and platform-specific edits of event footage — so one core theme scaled into brand, KOL/KOC, ads, and livestream content while staying visually consistent.",
            vi: "Xây dựng hệ thống nội dung gốc cho toàn chiến dịch — ý tưởng chủ đạo, định hướng hình ảnh, tuyến nội dung riêng từng dòng xe, kịch bản video ngắn/trải nghiệm/giới thiệu, và biên tập nội dung sự kiện theo từng nền tảng — để một chủ đề chính triển khai thành nhiều phiên bản cho kênh thương hiệu, KOL/KOC, quảng cáo và livestream mà vẫn nhất quán hình ảnh.",
          },
        ],
      },
      {
        heading: { en: "Skills Applied", vi: "Kỹ Năng Áp Dụng" },
        body: [
          {
            en: "Integrated Marketing Communications; campaign planning & coordination; KOL/KOC research, booking & management; creative brief development; content strategy & production; lifestyle content direction; event planning & on-site coordination; livestream planning & production; Facebook & TikTok ads; paid media optimization; social media management; campaign performance tracking; vendor & stakeholder management.",
            vi: "Integrated Marketing Communications; lên kế hoạch & điều phối chiến dịch; tìm kiếm, booking & quản lý KOL/KOC; xây dựng creative brief; chiến lược & sản xuất nội dung; định hướng content lifestyle; lên kế hoạch & điều phối sự kiện; lên kế hoạch & sản xuất livestream; quảng cáo Facebook & TikTok; tối ưu paid media; quản lý mạng xã hội; theo dõi hiệu quả chiến dịch; quản lý nhà cung cấp & các bên liên quan.",
          },
        ],
      },
    ],
    images: playImgs("vinfast-emobility", 5, ["webp", "webp", "webp", "webp", "webp"]),
  },
  {
    slug: "pho-de-nhat",
    title: { en: "Pho De Nhat — Heritage Recipe Campaign", vi: "Phở Đệ Nhất — Chiến Dịch Bí Quyết Gia Truyền" },
    year: "2023–2024",
    tag: { en: "Content, KOC/KOL & Short Video", vi: "Content, KOC/KOL & Short Video" },
    body: [
      {
        en: "As Account / Creative Planner / Part-time Brand Executive / Booking, I covered Content Writer, KOC/KOL Booking, and Short Video Content Direction on this campaign — built around Pho De Nhat's \"Heritage Recipe\" story (\"15 years selling pho\", 12-hour bone broth) and anchored by the brand's flagship store opening in Hanoi's Old Quarter (10 Ly Thai To, Hoan Kiem — 13/6/2024).",
        vi: 'Trong vai trò Account / Creative Planner / Part-time Brand Executive / Booking, tôi phụ trách Content Writer, Booking KOC/KOL và Short Video Content Direction trong chiến dịch này — xoay quanh câu chuyện "Bí quyết gia truyền" của Phở Đệ Nhất ("15 năm bán phở", hầm xương 12 tiếng), lấy mốc khai trương cửa hàng flagship tại Phố Cổ Hà Nội (số 10 Lý Thái Tổ, Hoàn Kiếm — 13/6/2024) làm trọng tâm.',
      },
    ],
    study: [
      {
        heading: { en: "Content Writer", vi: "Content Writer" },
        body: [
          {
            en: "Wrote the key message and caption system carrying the \"Heritage Recipe\" story across Facebook and TikTok — the 15-years-selling-pho claim, the 12-hour bone broth process, and the grand-opening announcement copy (\"Hà Nội ơi!!! Phở Đệ Nhất khai trương\").",
            vi: 'Viết key message và hệ thống caption mang câu chuyện "Bí quyết gia truyền" xuyên suốt Facebook và TikTok — claim "15 năm bán phở", quy trình hầm xương 12 tiếng, và copy thông báo khai trương ("Hà Nội ơi!!! Phở Đệ Nhất khai trương").',
          },
          {
            en: "Wrote copy tying the restaurant campaign to Pho De Nhat's Acecook-partnered instant noodle line (Phở Bò, Phở Gà), so the same heritage story worked across both the dine-in and retail sides of the brand.",
            vi: "Viết nội dung kết nối chiến dịch tại quán với dòng sản phẩm mì ăn liền hợp tác Acecook (Phở Bò, Phở Gà), để cùng một câu chuyện bí quyết gia truyền chạy xuyên suốt cả mảng tại quán lẫn retail.",
          },
        ],
      },
      {
        heading: { en: "KOC/KOL Booking", vi: "Booking KOC/KOL" },
        body: [
          {
            en: "Sourced and booked KOC/KOL for the grand-opening key visual and launch content, briefing talent on the heritage-recipe angle so their content stayed on-message rather than generic restaurant reviews.",
            vi: "Tìm kiếm và booking KOC/KOL cho key visual khai trương và content ra mắt, brief talent theo đúng góc độ bí quyết gia truyền để nội dung không rơi vào dạng review quán ăn chung chung.",
          },
          {
            en: "Coordinated KOC visits and check-ins around the Old Quarter opening day itself to generate authentic, on-the-ground content alongside the produced key visual.",
            vi: "Điều phối lịch KOC ghé quán và check-in quanh ngày khai trương tại Phố Cổ để có thêm content thực tế, chân thực song song với key visual đã sản xuất.",
          },
        ],
      },
      {
        heading: { en: "Short Video Content Direction", vi: "Short Video Content Direction" },
        body: [
          {
            en: "Directed short-form video for TikTok and Facebook around the opening and the 12-hour broth process — framing the kitchen/broth-making process as content, not just the finished bowl, to back up the heritage claim with something viewers could actually see.",
            vi: "Định hướng video ngắn cho TikTok và Facebook xoay quanh sự kiện khai trương và quy trình hầm xương 12 tiếng — đưa cảnh bếp/nấu nước dùng vào content thay vì chỉ quay tô phở thành phẩm, để chứng minh claim bí quyết gia truyền bằng hình ảnh thật.",
          },
        ],
      },
      {
        heading: { en: "Skills Applied", vi: "Kỹ Năng Áp Dụng" },
        body: [
          {
            en: "Copywriting & key message development, KOC/KOL sourcing and briefing, short-form video content direction, and campaign coordination tying a physical store opening to ongoing social content.",
            vi: "Copywriting & xây dựng key message, tìm kiếm và brief KOC/KOL, định hướng content video ngắn, và điều phối chiến dịch kết nối sự kiện khai trương thực tế với content social duy trì sau đó.",
          },
        ],
      },
    ],
    images: playImgs("pho-de-nhat", 5, ["webp", "webp", "webp", "webp", "webp"]),
  },
  {
    slug: "dalat-hasfarm",
    title: { en: "Dalat Hasfarm — Facebook & TikTok Content Campaign", vi: "Dalat Hasfarm — Chiến Dịch Content Facebook & TikTok" },
    year: "2023–2024",
    tag: { en: "Social Content Campaign", vi: "Social Content Campaign" },
    body: [
      {
        en: "As Account / Media Production / Part-time Brand Executive, I managed both the Facebook and TikTok channels for Dalat Hasfarm across 2023–2024, responsible for content direction and production — short video, TikTok content, and Facebook content — to grow brand awareness.",
        vi: "Trong vai trò Account / Media Production / Part-time Brand Executive, tôi quản lý cả 2 kênh Facebook và TikTok của Dalat Hasfarm trong giai đoạn 2023–2024, chịu trách nhiệm định hướng và sản xuất nội dung — short video, content TikTok và content Facebook — nhằm tăng độ nhận diện thương hiệu.",
      },
    ],
    study: [
      {
        heading: { en: "Behind-the-Scenes Storytelling", vi: "Góc Nhìn Hậu Trường" },
        body: [
          {
            en: "Brought customers a new perspective beyond the finished flower arrangements they usually saw: an inside look at the greenhouses, the flower farms, and the methods used to harvest and transport flowers — content most audiences never got to see.",
            vi: "Mang đến cho khách hàng một góc nhìn mới, khác với hình ảnh hoa thành phẩm quen thuộc: góc nhìn từ bên trong nhà kính, các trang trại trồng hoa, cùng các phương pháp khai thác và di chuyển hoa — những nội dung mà phần lớn khán giả chưa từng thấy.",
          },
        ],
      },
      {
        heading: { en: "Content Direction & Production", vi: "Định Hướng & Sản Xuất Nội Dung" },
        body: [
          {
            en: "Directed and produced short-form video for TikTok and Facebook built around this behind-the-scenes angle, alongside standard product and brand content, keeping a consistent posting rhythm across both platforms.",
            vi: "Định hướng và sản xuất video ngắn cho TikTok và Facebook xoay quanh góc nhìn hậu trường này, song song với content sản phẩm và thương hiệu thông thường, giữ nhịp đăng bài đều đặn trên cả 2 nền tảng.",
          },
        ],
      },
      {
        heading: { en: "Digital Shelf Talker", vi: "Digital Shelf Talker" },
        body: [
          {
            en: "Also planned point-of-sale content and directly developed the concept, storyboard, and CTA, coordinating motion production for Dalat Hasfarm's Digital Shelf Talker — extending the same brand storytelling into the retail environment.",
            vi: "Ngoài ra còn lên kế hoạch nội dung tại điểm bán và trực tiếp phát triển concept, storyboard, CTA, phối hợp motion production cho Digital Shelf Talker của Dalat Hasfarm — mở rộng cùng câu chuyện thương hiệu sang môi trường bán lẻ.",
          },
        ],
      },
      {
        heading: { en: "Skills Applied", vi: "Kỹ Năng Áp Dụng" },
        body: [
          {
            en: "Multi-platform content direction (Facebook & TikTok), short-form video production, storytelling with behind-the-scenes/farm content, and retail motion content coordination for the Digital Shelf Talker.",
            vi: "Định hướng content đa nền tảng (Facebook & TikTok), sản xuất video ngắn, kể chuyện bằng content hậu trường/trang trại, và điều phối motion content bán lẻ cho Digital Shelf Talker.",
          },
        ],
      },
    ],
    images: playImgs("dalat-hasfarm", 5, ["webp"]),
  },
  {
    slug: "lazada-sale-video",
    title: { en: "Lazada — Major Sale Video Campaign", vi: "Lazada — Video Campaign cho ngày sale lớn" },
    year: "2023",
    tag: { en: "Video Campaign", vi: "Video Campaign" },
    body: [
      {
        en: "As Account / Media Production / PM, I planned production around the sale calendar and directly handled footage, voice-over, versioning, brand guidelines, and deadlines for Lazada's advertising videos.",
        vi: "Trong vai trò Account / Media Production / PM, tôi lập kế hoạch sản xuất theo lịch sale và trực tiếp xử lý footage, voice-over, version, brand guideline cùng deadline cho video quảng cáo Lazada.",
      },
    ],
    images: playImgs("lazada-sale-video", 5, ["webp"]),
  },
  {
    slug: "van-don-sea-village",
    title: { en: "Van Don Sea Village — Full Marketing Ownership", vi: "Làng Nuôi Biển Vân Đồn — Chịu Trách Nhiệm Marketing Full" },
    year: "2022",
    tag: { en: "Brand Marketing", vi: "Brand Marketing" },
    body: [
      {
        en: "As a Brand Marketing Specialist, I was responsible for marketing in full for Van Don Sea Village — from brand strategy through to content and channel execution, not positioning alone handed off for someone else to run.",
        vi: "Trong vai trò Brand Marketing Specialist, tôi chịu trách nhiệm marketing full cho Làng Nuôi Biển Vân Đồn — từ chiến lược thương hiệu đến triển khai content và kênh, không chỉ dừng ở định vị rồi giao lại cho người khác thực thi.",
      },
    ],
    study: [
      {
        heading: { en: "Brand Strategy & Positioning", vi: "Chiến Lược & Định Vị Thương Hiệu" },
        body: [
          {
            en: "Built the brand plan and directly developed the positioning (\"Hải sản Vân Đồn — vị biển nơi đất rồng thiêng\"), brand story, flagship model, introduction materials, and rollout roadmap for the destination brand.",
            vi: "Xây brand plan và trực tiếp phát triển định vị (\"Hải sản Vân Đồn — vị biển nơi đất rồng thiêng\"), brand story, mô hình flagship, tài liệu giới thiệu cùng lộ trình triển khai cho thương hiệu điểm đến.",
          },
        ],
      },
      {
        heading: { en: "Content & Social Execution", vi: "Triển Khai Content & Social" },
        body: [
          {
            en: "Ran Facebook content for the brand, and directed product/food photography — from working fishermen and oyster farms to the finished seafood dishes (grilled oysters, seafood congee) — to carry the brand story into everyday social content, not just launch materials.",
            vi: "Vận hành content Facebook cho thương hiệu, và định hướng chụp ảnh sản phẩm/món ăn — từ hình ảnh ngư dân, bè nuôi hàu đến các món hải sản thành phẩm (hàu nướng, cháo hải sản) — để đưa brand story vào content hàng ngày, không chỉ dừng ở tài liệu ra mắt.",
          },
        ],
      },
      {
        heading: { en: "Skills Applied", vi: "Kỹ Năng Áp Dụng" },
        body: [
          {
            en: "Brand strategy & positioning, brand storytelling, content planning & social execution, and photography direction — covering both the strategic groundwork and the ongoing content that kept the brand visible day to day.",
            vi: "Chiến lược & định vị thương hiệu, xây brand story, lập kế hoạch nội dung & triển khai social, và định hướng chụp ảnh — bao quát cả phần nền tảng chiến lược lẫn content duy trì độ hiện diện của thương hiệu hàng ngày.",
          },
        ],
      },
    ],
    images: playImgs("van-don-sea-village", 5, ["webp", "webp", "webp", "webp", "webp"]),
  },
  {
    slug: "catier-pet-food",
    title: { en: "Catier — Fresh Pet Food Marketing & GTM", vi: "Catier — Marketing & GTM cho đồ ăn tươi thú cưng" },
    year: "2022",
    tag: { en: "Marketing & GTM", vi: "Marketing & GTM" },
    body: [
      {
        en: "As a Brand Marketing Executive, I owned marketing end-to-end for Catier, solo — go-to-market planning, content, and the online-to-offline sales operation, with no dedicated team to hand work off to.",
        vi: "Trong vai trò Brand Marketing Executive, tôi trực tiếp phụ trách toàn bộ marketing cho Catier, một mình — từ lên kế hoạch go-to-market, content, đến vận hành bán hàng online-to-offline — không có team riêng để giao việc.",
      },
      {
        en: "Fresh Pet Food is a harder GTM problem than shelf-stable kibble: short shelf life meant the sales model, not just the content, had to be built around freshness.",
        vi: "Fresh Pet Food là một bài toán go-to-market khó hơn đồ khô đóng gói: hạn sử dụng ngắn buộc mô hình bán hàng, chứ không chỉ content, phải được xây dựng xoay quanh yếu tố tươi mới.",
      },
    ],
    study: [
      {
        heading: { en: "Go-to-Market Strategy", vi: "Chiến Lược Go-to-Market" },
        body: [
          {
            en: "Positioned Catier on \"100% nguyên liệu tươi\" (100% fresh ingredients) against dry-kibble incumbents, and built the launch plan around trial-driving offers (e.g. the \"Mua 1 Được 6\" bundle) to overcome the switching cost of a new, unfamiliar format.",
            vi: "Định vị Catier trên yếu tố \"100% nguyên liệu tươi\" để cạnh tranh với các thương hiệu đồ khô đã có chỗ đứng, xây kế hoạch ra mắt xoay quanh các ưu đãi kích thích dùng thử (như combo \"Mua 1 Được 6\") để vượt qua rào cản chuyển đổi sang một định dạng sản phẩm còn mới lạ.",
          },
          {
            en: "Planned the channel mix from scratch: social content to build awareness and trust, Facebook and Shopee to convert, and a pickup-station network to solve last-mile delivery for a chilled, short-shelf-life product.",
            vi: "Lên kế hoạch kênh bán từ đầu: content social để xây nhận diện và niềm tin, Facebook và Shopee để chuyển đổi, và mạng lưới pickup station để giải bài toán giao hàng chặng cuối cho sản phẩm cần bảo quản lạnh, hạn dùng ngắn.",
          },
        ],
      },
      {
        heading: { en: "Online Sales — Facebook & Shopee", vi: "Bán Hàng Online — Facebook & Shopee" },
        body: [
          {
            en: "Ran the Catier Petfood Facebook page as the primary sales channel — content-to-DM/comment order flow, promo posts, and direct customer messaging.",
            vi: "Vận hành fanpage Catier Petfood làm kênh bán chính — quy trình từ content ra đơn qua inbox/comment, bài đăng khuyến mãi và nhắn tin trực tiếp với khách.",
          },
          {
            en: "Set up and managed the Shopee shop: product listings, pricing, and promotions, giving customers a self-serve checkout option alongside the Facebook-led sales flow.",
            vi: "Thiết lập và quản lý shop Shopee: đăng sản phẩm, giá bán và khuyến mãi, tạo thêm lựa chọn tự đặt hàng bên cạnh luồng bán chính qua Facebook.",
          },
        ],
      },
      {
        heading: { en: "Pickup Station Network", vi: "Mạng Lưới Pickup Station" },
        body: [
          {
            en: "Coordinated a network of pickup points so customers could collect fresh orders nearby instead of relying on standard courier delivery — protecting product quality for a chilled item with a short shelf life.",
            vi: "Điều phối mạng lưới điểm pickup để khách có thể nhận đơn hàng tươi gần khu vực sinh sống thay vì phụ thuộc hoàn toàn vào giao hàng qua đơn vị vận chuyển thông thường — giữ chất lượng sản phẩm cho một mặt hàng cần bảo quản lạnh, hạn dùng ngắn.",
          },
        ],
      },
      {
        heading: { en: "Production Coordination", vi: "Điều Phối Xưởng Sản Xuất" },
        body: [
          {
            en: "Worked directly with the production workshop on output planning against the sales/promotion calendar, keeping supply aligned with demand spikes from campaigns like \"Mua 1 Được 6\".",
            vi: "Làm việc trực tiếp với xưởng sản xuất để lên kế hoạch sản lượng bám theo lịch bán hàng/khuyến mãi, đảm bảo nguồn cung đáp ứng được các đợt tăng nhu cầu từ chiến dịch như \"Mua 1 Được 6\".",
          },
        ],
      },
      {
        heading: { en: "Content Execution", vi: "Triển Khai Content" },
        body: [
          {
            en: "Built the monthly content calendar around Catier's product line (pate flavors: beef & cheese, tuna, shredded chicken, salmon, pigeon), wrote creative briefs and directed design/photography for posters and product visuals, and wrote captions, sales messaging, and educational copy (e.g. \"Cách chọn thức ăn cho Boss\") to build trust with pet owners.",
            vi: "Lên content calendar hàng tháng bám theo dòng sản phẩm của Catier (các vị pate: bò phô mai, cá ngừ, ức gà xé, cá hồi, chim câu), viết creative brief và định hướng thiết kế/chụp ảnh cho poster và product visual, viết caption, sales message và nội dung giáo dục (ví dụ \"Cách chọn thức ăn cho Boss\") để xây niềm tin với chủ nuôi thú cưng.",
          },
        ],
      },
      {
        heading: { en: "Skills Applied", vi: "Kỹ Năng Áp Dụng" },
        body: [
          {
            en: "Go-to-market planning, e-commerce channel management (Facebook & Shopee), offline logistics/pickup-point coordination, production & supply coordination, content planning & copywriting, and creative briefing & art direction — all without a dedicated team, so prioritization and time management mattered as much as the strategy or creative work itself.",
            vi: "Lập kế hoạch go-to-market, quản lý kênh e-commerce (Facebook & Shopee), điều phối logistics/điểm pickup offline, điều phối sản xuất & nguồn cung, lập kế hoạch nội dung & copywriting, viết brief & định hướng sáng tạo — tất cả không có team riêng, nên khả năng ưu tiên công việc và quản lý thời gian quan trọng ngang với chiến lược hay năng lực sáng tạo.",
          },
        ],
      },
    ],
    images: playImgs("catier-pet-food", 5, ["webp", "webp", "webp", "webp", "webp"]),
  },
];

// ---------- galleries ----------
// No real visual-art or photography content exists for Duc Nguyen in the
// source material — left untouched (still placeholder) per the brief.
export const art: Pic[] = [
  pic("/art/art-01.svg"),
  pic("/art/art-02.svg"),
  pic("/art/art-03.svg"),
  pic("/art/art-04.svg"),
  pic("/art/art-05.svg"),
  pic("/art/art-06.svg"),
];

// No real event-management portfolio content exists for Duc Nguyen yet —
// placeholder gallery, same pattern as `art`/`photography` above.
export const events: Pic[] = [
  pic("/events/event-01.svg"),
  pic("/events/event-02.svg"),
  pic("/events/event-03.svg"),
  pic("/events/event-04.svg"),
  pic("/events/event-05.svg"),
  pic("/events/event-06.svg"),
];

// ---------- sub-projects: channel/format breakdowns under a service ----------
// Both "Social Content" (parent "art") and "Media Production" (parent
// "photography") break down into a handful of channel- or format-specific
// pages, each following the same five-part brief: Overview, Vai trò, the
// pages/brands worked with, notable results, and a couple of featured
// posts. `pages` and `posts` are Duc's own material to compile — left as
// clearly-empty placeholders here rather than invented.
// A short, named case-study card for one client account — used where a
// sub-project's gallery is better shown as "which brand, what was the
// content role" rather than plain unlabeled photos.
export type ContentCase = {
  client: string;
  href?: string;
  cover: Pic;
  role: Bilingual;
  brief: Bilingual;
};

export type SubProject = {
  slug: string;
  parent: "art" | "photography";
  title: Bilingual;
  overview: Bilingual;
  role: Bilingual;
  pages: { name: string; href?: string; followers?: string }[]; // page/brand names worked with — fill in directly
  results: Bilingual[];
  posts: { title: Bilingual; href?: string }[];
  thumb: string;
  gallery: Pic[];
  cases?: ContentCase[];
};

const emptyResults: Bilingual[] = [
  { en: "Add a notable result here.", vi: "Thêm một kết quả nổi bật ở đây." },
];
const emptyPosts: SubProject["posts"] = [
  { title: { en: "Add a featured post here.", vi: "Thêm một bài viết nổi bật ở đây." } },
];

const socialFolderNum: Record<string, string> = {
  facebook: "01-facebook",
  tiktok: "02-tiktok",
  website: "03-website",
  shopee: "04-shopee",
  youtube: "05-youtube",
};
const productionFolderNum: Record<string, string> = {
  "short-video": "01-short-video",
  tvc: "02-tvc",
  livestream: "03-livestream",
};
// slot 0 is the card's own cover image — named "cover", not "01", so it
// reads as what it is when you're the one dropping files into the folder
const subGallery = (base: "05-social-content" | "06-media-production", slug: string, n: number, exts: string[] = []) => {
  const folder = base === "05-social-content" ? socialFolderNum[slug] : productionFolderNum[slug];
  return Array.from({ length: n }, (_, i) => {
    const name = i === 0 ? "cover" : `0${i + 1}`;
    return pic(`/photos/${base}/${folder}/${name}.${exts[i] ?? "svg"}`);
  });
};

export const subProjects: SubProject[] = [
  // ---- Social Content (under /work/art) ----
  {
    slug: "facebook",
    parent: "art",
    title: { en: "Content Facebook", vi: "Content Facebook" },
    overview: {
      en: "Planned and produced Facebook content across brand pages — posts, captions, and creative direction for organic and boosted reach.",
      vi: "Lên kế hoạch và sản xuất nội dung Facebook cho các fanpage thương hiệu — bài viết, caption và định hướng sáng tạo cho cả organic lẫn boost.",
    },
    role: {
      en: "Content Creator, Content Writer & Content Direction",
      vi: "Content Creator, Content Writer & Content Direction",
    },
    pages: [
      { name: "Kalite Việt Nam", href: "https://www.facebook.com/kalite.vn/", followers: "101.942" },
      { name: "Unie Việt Nam", href: "https://www.facebook.com/unievietnam/", followers: "89.455" },
      { name: "Bell Home - Tiện Ích Mọi Nhà", href: "https://www.facebook.com/bellhomevietnam.vn/", followers: "702" },
      { name: "Dalat Hasfarm", href: "https://www.facebook.com/hoatuoi.dalathasfarm/", followers: "567.945" },
      { name: "Palmolive Vietnam", href: "https://www.facebook.com/p/Palmolive-Vietnam-100065602415421/", followers: "8.483" },
      { name: "Colgate Vietnam", href: "https://www.facebook.com/VnColgate/", followers: "114.732" },
      { name: "Ladi Homestay", href: "https://www.facebook.com/ladihomestay" },
      { name: "Vincom", href: "https://www.facebook.com/vincom.com.vn/" },
      { name: "Vinhomes Vũ Yên", href: "https://www.facebook.com/vinhomesvuyen/" },
      { name: "Làng Nuôi Biển Vân Đồn", href: "https://www.facebook.com/LangNuoiBienVanDon", followers: "323" },
      { name: "Hasuta", href: "https://www.facebook.com/Hasuta.com.vn", followers: "18.982" },
      { name: "Cooken Agency", href: "https://www.facebook.com/cookenvietnam/" },
      { name: "Vinhomes Global Gate Hạ Long", href: "https://www.facebook.com/vhgghalong.official" },
    ],
    results: emptyResults,
    posts: emptyPosts,
    thumb: "/photos/05-social-content/01-facebook/cover.webp",
    gallery: subGallery("05-social-content", "facebook", 5, ["webp"]),
    cases: [
      {
        client: "Palmolive Vietnam",
        cover: pic("/photos/05-social-content/01-facebook/case-studies/01-palmolive/cover.webp"),
        role: { en: "Content Writer & Planner", vi: "Content Writer & Planner" },
        brief: {
          en: "Organic Facebook content for a global personal-care brand's Vietnam page — post planning that keeps a consistent international brand voice for a local audience.",
          vi: "Content Facebook organic cho fanpage Việt Nam của một thương hiệu chăm sóc cá nhân toàn cầu — lên kế hoạch bài đăng giữ đúng giọng thương hiệu quốc tế cho khán giả trong nước.",
        },
      },
      {
        client: "Unie Việt Nam",
        cover: pic("/photos/05-social-content/01-facebook/case-studies/02-unie/cover.webp"),
        role: { en: "Content Planner & Copywriter", vi: "Content Planner & Copywriter" },
        brief: {
          en: "Product-education content for a smart kitchen appliance brand — feature explainers, recipe-style posts, and promo support.",
          vi: "Content giới thiệu và giáo dục người dùng cho thương hiệu thiết bị nhà bếp thông minh — bài viết tính năng, nội dung dạng công thức và hỗ trợ chương trình khuyến mãi.",
        },
      },
      {
        client: "Kalite Việt Nam",
        cover: pic("/photos/05-social-content/01-facebook/case-studies/03-kalite/cover.webp"),
        role: { en: "Content Planner & Copywriter", vi: "Content Planner & Copywriter" },
        brief: {
          en: "Brand-building content for a smart home appliance brand — always-on posts plus launch support for new product lines.",
          vi: "Content xây dựng thương hiệu cho ngành hàng thiết bị gia dụng thông minh — bài đăng always-on kết hợp hỗ trợ ra mắt các dòng sản phẩm mới.",
        },
      },
      {
        client: "Bell Home",
        cover: pic("/photos/05-social-content/01-facebook/case-studies/04-bellhome/cover.webp"),
        role: { en: "Content Planner & Copywriter", vi: "Content Planner & Copywriter" },
        brief: {
          en: "Always-on social content for a household goods brand — a steady posting cadence mixing awareness content with traffic-driving posts.",
          vi: "Content social always-on cho ngành hàng đồ gia dụng — duy trì tần suất đăng bài đều đặn, kết hợp nội dung nhận diện thương hiệu và bài viết kéo traffic.",
        },
      },
      {
        client: "Cooken Agency",
        cover: pic("/photos/05-social-content/01-facebook/case-studies/05-cooken/cover.webp"),
        role: { en: "Content Direction", vi: "Content Direction" },
        brief: {
          en: "Agency-side content direction — social content supporting Cooken's work connecting brands with KOLs/KOCs.",
          vi: "Định hướng nội dung phía agency — content social hỗ trợ hoạt động kết nối nhãn hàng với KOL/KOC của Cooken.",
        },
      },
      {
        client: "Làng Nuôi Biển Vân Đồn",
        href: "https://www.facebook.com/LangNuoiBienVanDon",
        cover: pic("/photos/05-social-content/01-facebook/case-studies/06-van-don/cover.webp"),
        role: { en: "Brand Marketing Specialist", vi: "Brand Marketing Specialist" },
        brief: {
          en: "Content Facebook for a seafood destination brand — product and lifestyle photography-led posts built around the fishing-village story.",
          vi: "Content Facebook cho thương hiệu điểm đến hải sản — bài viết dẫn dắt bằng ảnh sản phẩm và đời sống, xoay quanh câu chuyện làng chài.",
        },
      },
    ],
  },
  {
    slug: "tiktok",
    parent: "art",
    title: { en: "Content TikTok", vi: "Content TikTok" },
    overview: {
      en: "Developed short-form video concepts and scripts for TikTok, from hook to CTA, tailored to each brand's audience.",
      vi: "Phát triển ý tưởng và kịch bản video ngắn cho TikTok, từ hook đến CTA, phù hợp với đối tượng khán giả của từng thương hiệu.",
    },
    role: { en: "Content Planner & Scriptwriter", vi: "Content Planner & Scriptwriter" },
    pages: [
      { name: "Palmolive Vietnam", href: "https://www.tiktok.com/@palmolivevn", followers: "39.603" },
      { name: "Colgate Vietnam", href: "https://www.tiktok.com/@colgatevietnam", followers: "253.042" },
      { name: "Unie-Kalite Vietnam", href: "https://www.tiktok.com/@unie.official", followers: "24.248" },
      { name: "Bell Home - Bán Hàng Tận Gốc", href: "https://www.tiktok.com/@bellhomechinhhang", followers: "12.400" },
      { name: "Unie Xin Chào", href: "https://www.tiktok.com/@unie.kalite.xinchao", followers: "2.640" },
      { name: "Remmy Collection", href: "https://www.tiktok.com/@monsieur_rem", followers: "140.414" },
      { name: "Nguyễn Hằng Official", href: "https://www.tiktok.com/@nguyenhang.venus", followers: "77.381" },
      { name: "Dalat Hasfarm", href: "https://www.tiktok.com/@dalathasfarmofficial", followers: "55.856" },
      { name: "VPBank", href: "https://www.tiktok.com/@vipidilam", followers: "62.355" },
      { name: "SeABank", href: "https://www.tiktok.com/@seabankofficial", followers: "577.452" },
      { name: "Vincom", href: "https://www.tiktok.com/@vincom.com.vn", followers: "198.261" },
      { name: "Vinhomes Golden City", href: "https://www.tiktok.com/@goldencity.vinhomes.vn", followers: "2.545" },
      { name: "Vinhomes Royal Island", href: "https://www.tiktok.com/@vhmroyalisland", followers: "2.130" },
    ],
    results: emptyResults,
    posts: emptyPosts,
    thumb: "/photos/05-social-content/02-tiktok/cover.webp",
    gallery: subGallery("05-social-content", "tiktok", 5, ["webp", "webp"]),
  },
  {
    slug: "website",
    parent: "art",
    title: { en: "Content Website", vi: "Content Website" },
    overview: {
      en: "Wrote and structured website content — landing pages, product pages, and articles — aligned with brand voice and SEO basics.",
      vi: "Viết và tổ chức nội dung website — trang landing, trang sản phẩm và bài viết — bám sát giọng thương hiệu và các nguyên tắc SEO cơ bản.",
    },
    role: { en: "Content Writer", vi: "Content Writer" },
    pages: [
      { name: "ukg.com.vn", href: "https://ukg.com.vn/" },
      { name: "bellhome.vn", href: "https://bellhome.vn/" },
      { name: "ladihomestay.com", href: "https://ladihomestay.com/" },
      { name: "kalite.vn", href: "https://kalite.vn/" },
      { name: "unie.com.vn", href: "https://unie.com.vn/" },
      { name: "hasuta.com.vn", href: "https://hasuta.com.vn/" },
      { name: "cooken.vn", href: "https://cooken.vn/" },
    ],
    results: emptyResults,
    posts: emptyPosts,
    thumb: "/photos/05-social-content/03-website/cover.webp",
    gallery: subGallery("05-social-content", "website", 5, ["webp"]),
    cases: [
      {
        client: "UKG Group",
        href: "https://ukg.com.vn/",
        cover: pic("/photos/05-social-content/03-website/case-studies/01-ukg/cover.svg"),
        role: { en: "Content Writer", vi: "Content Writer" },
        brief: {
          en: "Corporate website content for UKG Group — the conglomerate behind the Unie, Kalite, Hasuta, Uhome and Fagor brands.",
          vi: "Nội dung trang doanh nghiệp cho UKG Group — tập đoàn sở hữu các thương hiệu Unie, Kalite, Hasuta, Uhome và Fagor.",
        },
      },
      {
        client: "Bell Home",
        href: "https://bellhome.vn/",
        cover: pic("/photos/05-social-content/03-website/case-studies/02-bellhome/cover.webp"),
        role: { en: "Content Writer", vi: "Content Writer" },
        brief: {
          en: "Landing and product page copy for a household goods brand's website.",
          vi: "Nội dung trang landing và trang sản phẩm cho website ngành hàng đồ gia dụng.",
        },
      },
      {
        client: "Ladi Homestay",
        href: "https://ladihomestay.com/",
        cover: pic("/photos/05-social-content/03-website/case-studies/03-ladihomestay/cover.webp"),
        role: { en: "Content Writer", vi: "Content Writer" },
        brief: {
          en: "Room and service page copy for a homestay brand's booking website.",
          vi: "Nội dung trang phòng và dịch vụ cho website đặt phòng của thương hiệu homestay.",
        },
      },
      {
        client: "Kalite",
        href: "https://kalite.vn/",
        cover: pic("/photos/05-social-content/03-website/case-studies/04-kalite/cover.webp"),
        role: { en: "Content Writer", vi: "Content Writer" },
        brief: {
          en: "Product and category page copy for a smart home appliance brand's website.",
          vi: "Nội dung trang sản phẩm và danh mục cho website thương hiệu thiết bị gia dụng thông minh.",
        },
      },
      {
        client: "Unie",
        href: "https://unie.com.vn/",
        cover: pic("/photos/05-social-content/03-website/case-studies/05-unie/cover.webp"),
        role: { en: "Content Writer", vi: "Content Writer" },
        brief: {
          en: "Product page copy for a smart kitchen appliance brand's website.",
          vi: "Nội dung trang sản phẩm cho website thương hiệu thiết bị nhà bếp thông minh.",
        },
      },
      {
        client: "Hasuta",
        href: "https://hasuta.com.vn/",
        cover: pic("/photos/05-social-content/03-website/case-studies/06-hasuta/cover.webp"),
        role: { en: "Content Writer", vi: "Content Writer" },
        brief: {
          en: "Product page copy for a home health-care and massage equipment brand's website.",
          vi: "Nội dung trang sản phẩm cho website thương hiệu thiết bị chăm sóc sức khỏe và massage tại nhà.",
        },
      },
      {
        client: "Cooken",
        href: "https://cooken.vn/",
        cover: pic("/photos/05-social-content/03-website/case-studies/07-cooken/cover.svg"),
        role: { en: "Content Direction", vi: "Content Direction" },
        brief: {
          en: "Website content direction for Cooken's own agency site.",
          vi: "Định hướng nội dung cho website riêng của agency Cooken.",
        },
      },
    ],
  },
  {
    slug: "shopee",
    parent: "art",
    title: { en: "Content Shopee", vi: "Content Shopee" },
    overview: {
      en: "Built product listing copy and shop-page content for Shopee, balancing conversion-focused writing with brand consistency.",
      vi: "Xây dựng nội dung mô tả sản phẩm và trang shop trên Shopee, cân bằng giữa nội dung thúc đẩy chuyển đổi và tính nhất quán thương hiệu.",
    },
    role: { en: "E-commerce Content Writer", vi: "E-commerce Content Writer" },
    pages: [
      { name: "Unie Official Store", href: "https://shopee.vn/unie_official_store" },
      { name: "Kalite Official Store", href: "https://shopee.vn/kalite_official_store" },
      { name: "BellHome Chính Hãng", href: "https://shopee.vn/dkonighome" },
      { name: "BellHome - Bán Hàng Tận Gốc", href: "https://shopee.vn/dkonigbeauty" },
      { name: "Catier Pet Shop", href: "https://shopee.vn/catierpetshop" },
    ],
    results: emptyResults,
    posts: emptyPosts,
    thumb: "/photos/05-social-content/04-shopee/cover.webp",
    gallery: subGallery("05-social-content", "shopee", 5, ["webp"]),
    cases: [
      {
        client: "Unie Official Store",
        href: "https://shopee.vn/unie_official_store",
        cover: pic("/photos/05-social-content/04-shopee/case-studies/01-unie/cover.webp"),
        role: { en: "E-commerce Content Writer", vi: "E-commerce Content Writer" },
        brief: {
          en: "Product listing copy for a smart kitchen appliance brand's Shopee shop.",
          vi: "Nội dung mô tả sản phẩm cho shop Shopee của thương hiệu thiết bị nhà bếp thông minh.",
        },
      },
      {
        client: "Kalite Official Store",
        href: "https://shopee.vn/kalite_official_store",
        cover: pic("/photos/05-social-content/04-shopee/case-studies/02-kalite/cover.webp"),
        role: { en: "E-commerce Content Writer", vi: "E-commerce Content Writer" },
        brief: {
          en: "Product listing copy for a smart home appliance brand's Shopee shop.",
          vi: "Nội dung mô tả sản phẩm cho shop Shopee của thương hiệu thiết bị gia dụng thông minh.",
        },
      },
      {
        client: "BellHome Chính Hãng",
        href: "https://shopee.vn/dkonighome",
        cover: pic("/photos/05-social-content/04-shopee/case-studies/03-bellhome-home/cover.svg"),
        role: { en: "E-commerce Content Writer", vi: "E-commerce Content Writer" },
        brief: {
          en: "Product listing copy for Bell Home's household goods shop on Shopee.",
          vi: "Nội dung mô tả sản phẩm cho shop đồ gia dụng của Bell Home trên Shopee.",
        },
      },
      {
        client: "BellHome - Bán Hàng Tận Gốc",
        href: "https://shopee.vn/dkonigbeauty",
        cover: pic("/photos/05-social-content/04-shopee/case-studies/04-bellhome-beauty/cover.svg"),
        role: { en: "E-commerce Content Writer", vi: "E-commerce Content Writer" },
        brief: {
          en: "Product listing copy for Bell Home's factory-direct shop on Shopee.",
          vi: "Nội dung mô tả sản phẩm cho shop bán hàng tận gốc của Bell Home trên Shopee.",
        },
      },
      {
        client: "Catier Pet Shop",
        href: "https://shopee.vn/catierpetshop",
        cover: pic("/photos/05-social-content/04-shopee/case-studies/05-catier/cover.webp"),
        role: { en: "E-commerce Content Writer", vi: "E-commerce Content Writer" },
        brief: {
          en: "Product listing copy for Catier's fresh pet food shop on Shopee.",
          vi: "Nội dung mô tả sản phẩm cho shop đồ ăn tươi thú cưng của Catier trên Shopee.",
        },
      },
    ],
  },
  {
    slug: "youtube",
    parent: "art",
    title: { en: "Content YouTube", vi: "Content YouTube" },
    overview: {
      en: "Planned video topics, titles, and descriptions for YouTube, supporting longer-form brand storytelling and search discovery.",
      vi: "Lên kế hoạch chủ đề, tiêu đề và mô tả video cho YouTube, hỗ trợ kể chuyện thương hiệu dạng dài và khả năng tìm kiếm.",
    },
    role: { en: "Content Planner", vi: "Content Planner" },
    pages: [
      { name: "Wolfoo BellHome", href: "https://www.youtube.com/channel/UCCreAfCtzPzNWASZHukiu2g" },
      { name: "Kalite Vietnam", href: "https://www.youtube.com/channel/UCPGZzLb_lInrGyiuJ_I762g" },
      { name: "Unie Vietnam", href: "https://www.youtube.com/channel/UCEZnHUK2mJxIsPQCXS8IVxQ" },
      { name: "Hasuta Vietnam", href: "https://www.youtube.com/@hasutavietnam7707" },
    ],
    results: emptyResults,
    posts: emptyPosts,
    thumb: "/photos/05-social-content/05-youtube/cover.webp",
    gallery: subGallery("05-social-content", "youtube", 5, ["webp"]),
    cases: [
      {
        client: "Wolfoo BellHome",
        href: "https://www.youtube.com/channel/UCCreAfCtzPzNWASZHukiu2g",
        cover: pic("/photos/05-social-content/05-youtube/case-studies/01-bellhome-wolfoo/cover.svg"),
        role: { en: "Content Planner", vi: "Content Planner" },
        brief: {
          en: "Video topic planning for Bell Home's co-branded channel with the Wolfoo animated series, aimed at parents of young children.",
          vi: "Lên kế hoạch chủ đề video cho kênh đồng thương hiệu giữa Bell Home và series hoạt hình Wolfoo, hướng đến phụ huynh có con nhỏ.",
        },
      },
      {
        client: "Kalite Vietnam",
        href: "https://www.youtube.com/channel/UCPGZzLb_lInrGyiuJ_I762g",
        cover: pic("/photos/05-social-content/05-youtube/case-studies/02-kalite/cover.svg"),
        role: { en: "Content Planner", vi: "Content Planner" },
        brief: {
          en: "Video topics and descriptions for a smart home appliance brand's channel — product demos and recipe-style content.",
          vi: "Chủ đề và mô tả video cho kênh thương hiệu thiết bị gia dụng thông minh — nội dung giới thiệu sản phẩm và dạng công thức nấu ăn.",
        },
      },
      {
        client: "Unie Vietnam",
        href: "https://www.youtube.com/channel/UCEZnHUK2mJxIsPQCXS8IVxQ",
        cover: pic("/photos/05-social-content/05-youtube/case-studies/03-unie/cover.svg"),
        role: { en: "Content Planner", vi: "Content Planner" },
        brief: {
          en: "Video topics for a smart kitchen appliance brand's channel — usage guides and product unboxings.",
          vi: "Chủ đề video cho kênh thương hiệu thiết bị nhà bếp thông minh — hướng dẫn sử dụng và đập hộp sản phẩm.",
        },
      },
      {
        client: "Hasuta Vietnam",
        href: "https://www.youtube.com/@hasutavietnam7707",
        cover: pic("/photos/05-social-content/05-youtube/case-studies/04-hasuta/cover.svg"),
        role: { en: "Content Planner", vi: "Content Planner" },
        brief: {
          en: "Video topics for a home health-care and massage equipment brand's channel.",
          vi: "Chủ đề video cho kênh thương hiệu thiết bị chăm sóc sức khỏe và massage tại nhà.",
        },
      },
    ],
  },
  // ---- Media Production (under /work/photography) ----
  {
    slug: "short-video",
    parent: "photography",
    title: { en: "Short Video Production", vi: "Short Video Production" },
    overview: {
      en: "Concepted and produced short-form videos for social channels — from storyboard through shoot to final cut.",
      vi: "Lên ý tưởng và sản xuất video ngắn cho các kênh social — từ storyboard, quay dựng đến bản dựng cuối.",
    },
    role: { en: "Producer / Content Direction", vi: "Producer / Content Direction" },
    pages: [],
    results: emptyResults,
    posts: emptyPosts,
    thumb: "/photos/06-media-production/01-short-video/cover.webp",
    gallery: subGallery("06-media-production", "short-video", 5, ["webp"]),
  },
  {
    slug: "tvc",
    parent: "photography",
    title: { en: "TVC Production", vi: "TVC Production" },
    overview: {
      en: "Coordinated TVC production end-to-end — brief, storyboard, shoot-day production, and post-production review.",
      vi: "Điều phối sản xuất TVC toàn trình — brief, storyboard, sản xuất tại hiện trường và review hậu kỳ.",
    },
    role: { en: "Production Coordinator", vi: "Production Coordinator" },
    pages: [],
    results: emptyResults,
    posts: emptyPosts,
    thumb: "/photos/06-media-production/02-tvc/cover.webp",
    gallery: subGallery("06-media-production", "tvc", 5, ["webp"]),
  },
  {
    slug: "livestream",
    parent: "photography",
    title: { en: "Livestream Setup/Management", vi: "Livestream Setup/Management" },
    overview: {
      en: "Set up and managed livestream sessions — equipment, run-of-show, and on-the-day coordination across e-commerce and social platforms.",
      vi: "Thiết lập và quản lý các phiên livestream — thiết bị, kịch bản chương trình và điều phối tại chỗ trên các nền tảng e-commerce và social.",
    },
    role: { en: "Livestream Manager", vi: "Livestream Manager" },
    pages: [],
    results: emptyResults,
    posts: emptyPosts,
    thumb: "/photos/06-media-production/03-livestream/cover.webp",
    gallery: subGallery("06-media-production", "livestream", 5, ["webp", "svg", "svg", "webp"]),
  },
];

// ---------- Digital Ads / Performance: 4 platforms, each with its own case studies ----------
// Source: a "simulated media performance case studies" training dataset
// Duc wrote himself — figures are illustrative, not real client numbers
// (kept as his own disclaimer wherever it's shown in the UI). The shape
// below is deliberately loose (every field on AdsSection is optional)
// because the eight cases don't share one layout: some are a flat metrics
// list, some split into named groups (Regular/Payday/Mega Live), one is a
// multi-stage funnel, one breaks a single case into 5 content-angle
// groups. One section type covers all of it instead of forcing a shape
// that fits only some cases.
export type AdsPlatform = "fb-ads" | "tiktok-ads" | "shopee-ads" | "gg-ads";
export type MetricRow = { label: string; value: string };
export type FunnelStage = { value: string; label: string; note?: string };
export type AdsSection = {
  heading: string;
  body?: string[];
  bullets?: string[];
  metrics?: MetricRow[];
  funnel?: FunnelStage[];
  groups?: { name: string; metrics: MetricRow[] }[];
};
export type AdsCaseStudy = {
  slug: string;
  platform: AdsPlatform;
  client: string;
  title: string;
  platformLabel: string;
  budget: string;
  objective: string;
  images: Pic[];
  sections: AdsSection[];
};

export const adsPlatforms: { slug: AdsPlatform; label: string; thumb: Pic }[] = [
  { slug: "fb-ads", label: "FB Ads", thumb: pic("/photos/08-digital-ads/02-fb-ads.webp") },
  { slug: "tiktok-ads", label: "TikTok Ads", thumb: pic("/photos/08-digital-ads/03-tiktok-ads.webp") },
  { slug: "shopee-ads", label: "Shopee Ads", thumb: pic("/photos/08-digital-ads/04-shopee-ads.webp") },
  { slug: "gg-ads", label: "GG Ads", thumb: pic("/photos/08-digital-ads/05-gg-ads.webp") },
];

const adsGallery = (folder: string, n: number, exts: string[] = []) =>
  Array.from({ length: n }, (_, i) => pic(`/photos/08-digital-ads/case-studies/${folder}/0${i + 1}.${exts[i] ?? "svg"}`));


export const adsCaseStudies: AdsCaseStudy[] = [
  // ---- FB Ads (Meta) ----
  {
    slug: "bell-home-always-on-social",
    images: adsGallery("01-bell-home-always-on-social", 5, ["svg", "svg", "svg", "svg", "webp"]),
    platform: "fb-ads",
    client: "BELL HOME",
    title: "Always-on Social Campaign",
    platformLabel: "Meta",
    budget: "20.000.000 VNĐ/tháng",
    objective: "Duy trì độ phủ thương hiệu, tăng tương tác và hỗ trợ phân phối nội dung social.",
    sections: [
      {
        heading: "Campaign Approach",
        body: ["Ngân sách được chia thành 3 nhóm chính:"],
        bullets: [
          "12 triệu cho Awareness và Video Content.",
          "5 triệu để boost các bài có hiệu suất tốt.",
          "3 triệu kéo traffic về website và các trang sản phẩm.",
        ],
      },
      {
        heading: "Performance",
        body: [
          "Campaign đạt 400.000 người tiếp cận với 660.000 impressions, tương ứng frequency 1,65 lần/người.",
        ],
        metrics: [
          { label: "Spend", value: "20 triệu" },
          { label: "Reach", value: "400.000" },
          { label: "Impressions", value: "660.000" },
          { label: "Frequency", value: "1,65" },
          { label: "CPM", value: "30.300 VNĐ" },
          { label: "ThruPlay", value: "92.000" },
          { label: "Cost per ThruPlay", value: "217 VNĐ" },
          { label: "Engagement", value: "18.500" },
          { label: "CPE", value: "1.081 VNĐ" },
          { label: "Link Clicks", value: "6.800" },
          { label: "CTR", value: "1,03%" },
          { label: "CPC", value: "2.940 VNĐ" },
        ],
      },
    ],
  },
  {
    slug: "unie-always-on-facebook",
    images: adsGallery("02-unie-always-on-facebook", 5),
    platform: "fb-ads",
    client: "UNIE",
    title: "Always-on Facebook Campaign",
    platformLabel: "Meta",
    budget: "15.000.000 VNĐ/tháng",
    objective: "Duy trì brand visibility và hỗ trợ phân phối nội dung social.",
    sections: [
      {
        heading: "Campaign Approach",
        body: ["Always-on Media tập trung vào:"],
        bullets: [
          "Phân phối nội dung social.",
          "Duy trì độ phủ thương hiệu.",
          "Tăng engagement cho các nội dung chính.",
          "Tạo traffic và audience phục vụ retargeting.",
        ],
      },
      {
        heading: "Performance",
        metrics: [
          { label: "Spend", value: "15 triệu" },
          { label: "Reach", value: "260.000" },
          { label: "Impressions", value: "410.000" },
          { label: "Frequency", value: "1,58" },
          { label: "CPM", value: "36.600 VNĐ" },
          { label: "Engagement", value: "10.200" },
          { label: "CPE", value: "1.470 VNĐ" },
          { label: "Link Clicks", value: "4.700" },
          { label: "CTR", value: "1,15%" },
          { label: "CPC", value: "3.190 VNĐ" },
          { label: "ThruPlay", value: "55.000" },
          { label: "Cost per ThruPlay", value: "273 VNĐ" },
        ],
      },
    ],
  },
  {
    slug: "unie-content-sales-lead-gen",
    images: adsGallery("03-unie-content-sales-lead-gen", 5),
    platform: "fb-ads",
    client: "UNIE",
    title: "Content Sales & Lead Generation Campaign",
    platformLabel: "Meta",
    budget: "100.000.000 VNĐ/tháng",
    objective: "Sử dụng content bán hàng để thu lead và chuyển đổi thành doanh thu.",
    sections: [
      {
        heading: "Conversion Funnel",
        funnel: [
          { value: "2,15 triệu", label: "Impressions" },
          { value: "29.800", label: "Clicks", note: "CTR: 1,39%" },
          { value: "1.660", label: "Leads", note: "CPL: 60.200 VNĐ" },
          { value: "1.370", label: "Valid Leads", note: "Valid Lead Rate: 82,5%" },
          { value: "830", label: "MQL", note: "Cost per MQL: 120.500 VNĐ" },
          { value: "132", label: "Orders", note: "Lead → Order CVR: 7,95%" },
          { value: "310,2 triệu", label: "Revenue" },
        ],
      },
      {
        heading: "Overall Performance",
        metrics: [
          { label: "Ad Spend", value: "100 triệu" },
          { label: "Impressions", value: "2,15 triệu" },
          { label: "Clicks", value: "29.800" },
          { label: "CTR", value: "1,39%" },
          { label: "CPC", value: "3.360 VNĐ" },
          { label: "Leads", value: "1.660" },
          { label: "CPL", value: "60.200 VNĐ" },
          { label: "Valid Leads", value: "1.370" },
          { label: "Valid Lead Rate", value: "82,5%" },
          { label: "MQL", value: "830" },
          { label: "Cost per MQL", value: "120.500 VNĐ" },
          { label: "Orders", value: "132" },
          { label: "Lead → Order CVR", value: "7,95%" },
          { label: "CAC", value: "758.000 VNĐ" },
          { label: "AOV", value: "2,35 triệu" },
          { label: "Revenue", value: "310,2 triệu" },
          { label: "Revenue / Ad Spend", value: "3,10x" },
        ],
      },
      {
        heading: "Performance by Content Angle",
        groups: [
          {
            name: "Product Demo",
            metrics: [
              { label: "Spend", value: "28 triệu" },
              { label: "Leads", value: "440" },
              { label: "CPL", value: "63.600 VNĐ" },
              { label: "MQL", value: "242" },
              { label: "Orders", value: "44" },
              { label: "Revenue", value: "103,4 triệu" },
            ],
          },
          {
            name: "Pain Point Content",
            metrics: [
              { label: "Spend", value: "22 triệu" },
              { label: "Leads", value: "350" },
              { label: "CPL", value: "62.900 VNĐ" },
              { label: "MQL", value: "175" },
              { label: "Orders", value: "26" },
              { label: "Revenue", value: "61,1 triệu" },
            ],
          },
          {
            name: "KOC Review",
            metrics: [
              { label: "Spend", value: "20 triệu" },
              { label: "Leads", value: "315" },
              { label: "CPL", value: "63.500 VNĐ" },
              { label: "MQL", value: "180" },
              { label: "Orders", value: "32" },
              { label: "Revenue", value: "75,2 triệu" },
            ],
          },
          {
            name: "Promotion Content",
            metrics: [
              { label: "Spend", value: "18 triệu" },
              { label: "Leads", value: "365" },
              { label: "CPL", value: "49.300 VNĐ" },
              { label: "MQL", value: "128" },
              { label: "Orders", value: "14" },
              { label: "Revenue", value: "32,9 triệu" },
            ],
          },
          {
            name: "Retargeting",
            metrics: [
              { label: "Spend", value: "12 triệu" },
              { label: "Leads", value: "190" },
              { label: "CPL", value: "63.200 VNĐ" },
              { label: "MQL", value: "105" },
              { label: "Orders", value: "16" },
              { label: "Revenue", value: "37,6 triệu" },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "ladi-homestay-direct-booking",
    images: adsGallery("04-ladi-homestay-direct-booking", 5, ["webp", "webp", "webp"]),
    platform: "fb-ads",
    client: "LADI HOMESTAY",
    title: "Facebook Direct Booking Campaign",
    platformLabel: "Meta",
    budget: "20.000.000 VNĐ/tháng",
    objective: "Tăng số lượng khách đặt phòng trực tiếp.",
    sections: [
      {
        heading: "Campaign Approach",
        body: ["Ngân sách được chia thành hai nhóm audience chính."],
        groups: [
          {
            name: "Prospecting — 13 triệu",
            metrics: [],
          },
          {
            name: "Retargeting — 7 triệu",
            metrics: [],
          },
        ],
        bullets: [
          "Prospecting: khách có nhu cầu du lịch Hà Nội, couple travelers, business travelers, lookalike audiences.",
          "Retargeting: website visitors, người đã xem phòng, social engagers, người bắt đầu booking nhưng chưa hoàn tất.",
        ],
      },
      {
        heading: "Booking Funnel",
        funnel: [
          { value: "510.000", label: "Impressions" },
          { value: "11.200", label: "Website Clicks", note: "CTR: 2,20%" },
          { value: "460", label: "Booking Starts", note: "Click → Booking Start: 4,11%" },
          { value: "82", label: "Confirmed Bookings", note: "Booking Start → Confirm: 17,8%" },
          { value: "147,6 triệu", label: "Booking Revenue" },
        ],
      },
      {
        heading: "Performance",
        metrics: [
          { label: "Spend", value: "20 triệu" },
          { label: "Reach", value: "320.000" },
          { label: "Impressions", value: "510.000" },
          { label: "Frequency", value: "1,59" },
          { label: "CTR", value: "2,20%" },
          { label: "CPC", value: "1.786 VNĐ" },
          { label: "Booking Starts", value: "460" },
          { label: "Click → Booking Start", value: "4,11%" },
          { label: "Confirmed Bookings", value: "82" },
          { label: "Booking Start → Confirm", value: "17,8%" },
          { label: "CPA Booking", value: "243.900 VNĐ" },
          { label: "Average Booking Value", value: "1,8 triệu" },
          { label: "Booking Revenue", value: "147,6 triệu" },
          { label: "Booking ROAS", value: "7,38x" },
        ],
      },
      {
        heading: "Net Performance",
        metrics: [
          { label: "Cancellation Rate", value: "8,5%" },
          { label: "Confirmed Bookings", value: "82" },
          { label: "Completed Bookings", value: "~75" },
          { label: "Net Booking Revenue", value: "~135 triệu" },
          { label: "Net ROAS", value: "~6,75x" },
        ],
      },
    ],
  },
  {
    slug: "palmolive-brand-awareness",
    images: adsGallery("05-palmolive-brand-awareness", 5, ["webp"]),
    platform: "fb-ads",
    client: "PALMOLIVE",
    title: "Facebook Brand Awareness Campaign",
    platformLabel: "Meta",
    budget: "40.000.000 VNĐ/tháng",
    objective: "Tăng độ phủ thương hiệu và mức độ tiêu thụ video content.",
    sections: [
      {
        heading: "Campaign Approach",
        body: ["Ngân sách được chia thành:"],
        bullets: ["28 triệu cho Reach & Awareness.", "12 triệu cho Video Views & Engagement."],
      },
      {
        heading: "Performance",
        metrics: [
          { label: "Spend", value: "40 triệu" },
          { label: "Reach", value: "1 triệu" },
          { label: "Impressions", value: "1,7 triệu" },
          { label: "Frequency", value: "1,70" },
          { label: "CPM", value: "23.500 VNĐ" },
          { label: "ThruPlay", value: "330.000" },
          { label: "Cost per ThruPlay", value: "121 VNĐ" },
          { label: "Engagement", value: "51.000" },
          { label: "CPE", value: "784 VNĐ" },
          { label: "Link Clicks", value: "12.500" },
          { label: "CTR", value: "0,74%" },
        ],
      },
    ],
  },
  // ---- TikTok Ads (TikTok / TikTok Shop) ----
  {
    slug: "unie-tiktok-shop-livestream",
    images: adsGallery("06-unie-tiktok-shop-livestream", 5),
    platform: "tiktok-ads",
    client: "UNIE",
    title: "TikTok Shop Livestream Campaign",
    platformLabel: "TikTok Shop",
    budget: "35.000.000 VNĐ/tháng",
    objective: "Tăng traffic vào livestream và tối đa GMV.",
    sections: [
      {
        heading: "Campaign Approach",
        body: ["Ngân sách được phân bổ theo từng nhóm phiên livestream."],
        groups: [
          {
            name: "Regular Live — 6 phiên/tháng · 2,5 triệu/phiên",
            metrics: [
              { label: "Spend", value: "15 triệu" },
              { label: "GMV", value: "81 triệu" },
              { label: "ROI", value: "5,4x" },
            ],
          },
          {
            name: "Payday Live — 2 phiên/tháng · 4 triệu/phiên",
            metrics: [
              { label: "Spend", value: "8 triệu" },
              { label: "GMV", value: "56 triệu" },
              { label: "ROI", value: "7,0x" },
            ],
          },
          {
            name: "Mega Day Live — 2 phiên/tháng · 6 triệu/phiên",
            metrics: [
              { label: "Spend", value: "12 triệu" },
              { label: "GMV", value: "100,8 triệu" },
              { label: "ROI", value: "8,4x" },
            ],
          },
        ],
      },
      {
        heading: "Overall Performance",
        metrics: [
          { label: "Spend", value: "35 triệu" },
          { label: "Total Live Sessions", value: "10" },
          { label: "Live Views", value: "118.000" },
          { label: "Product Clicks", value: "19.600" },
          { label: "Orders", value: "190" },
          { label: "Product Click → Order CVR", value: "0,97%" },
          { label: "AOV", value: "1,25 triệu" },
          { label: "GMV", value: "237,8 triệu" },
          { label: "ROI", value: "6,79x" },
        ],
      },
    ],
  },
  {
    slug: "vinhomes-tiktok-follower-growth",
    images: adsGallery("07-vinhomes-tiktok-follower-growth", 5),
    platform: "tiktok-ads",
    client: "VINHOMES",
    title: "TikTok Follower Growth Campaign",
    platformLabel: "TikTok",
    budget: "30.000.000 VNĐ/tháng",
    objective: "Tăng follower và phát triển audience cho kênh TikTok.",
    sections: [
      {
        heading: "Campaign Performance",
        metrics: [
          { label: "Spend", value: "30 triệu" },
          { label: "Impressions", value: "1,45 triệu" },
          { label: "CPM", value: "20.700 VNĐ" },
          { label: "6-second Video Views", value: "390.000" },
          { label: "Profile Visits", value: "46.500" },
          { label: "Profile Visit Rate", value: "3,21%" },
          { label: "New Followers", value: "6.400" },
          { label: "Profile Visit → Follow", value: "13,8%" },
          { label: "Cost per Follower", value: "4.688 VNĐ" },
        ],
      },
      {
        heading: "Performance by Content Pillar",
        groups: [
          {
            name: "House / Apartment Tour",
            metrics: [
              { label: "Spend", value: "7 triệu" },
              { label: "Followers", value: "1.650" },
              { label: "CPF", value: "4.240 VNĐ" },
            ],
          },
          {
            name: "Lifestyle",
            metrics: [
              { label: "Spend", value: "6 triệu" },
              { label: "Followers", value: "1.350" },
              { label: "CPF", value: "4.440 VNĐ" },
            ],
          },
          {
            name: "Amenities",
            metrics: [
              { label: "Spend", value: "5 triệu" },
              { label: "Followers", value: "900" },
              { label: "CPF", value: "5.560 VNĐ" },
            ],
          },
          {
            name: "Location / Infrastructure",
            metrics: [
              { label: "Spend", value: "6 triệu" },
              { label: "Followers", value: "1.180" },
              { label: "CPF", value: "5.080 VNĐ" },
            ],
          },
          {
            name: "Resident Story",
            metrics: [
              { label: "Spend", value: "6 triệu" },
              { label: "Followers", value: "1.320" },
              { label: "CPF", value: "4.550 VNĐ" },
            ],
          },
        ],
      },
    ],
  },
  // ---- Shopee Ads ----
  {
    slug: "bell-home-shopee-livestream",
    images: adsGallery("08-bell-home-shopee-livestream", 5),
    platform: "shopee-ads",
    client: "BELL HOME",
    title: "Shopee Livestream Performance Campaign",
    platformLabel: "Shopee",
    budget: "40.000.000 VNĐ/tháng",
    objective: "Tăng traffic vào livestream và tối đa GMV trong các phiên bán hàng.",
    sections: [
      {
        heading: "Campaign Approach",
        body: ["Ngân sách được phân bổ theo quy mô và tiềm năng chuyển đổi của từng loại phiên livestream."],
        groups: [
          {
            name: "Regular Live — 8 phiên/tháng · 2 triệu/phiên",
            metrics: [
              { label: "Tổng spend", value: "16 triệu" },
              { label: "GMV", value: "72 triệu" },
              { label: "ROAS", value: "4,5x" },
            ],
          },
          {
            name: "Payday Live — 2 phiên/tháng · 4 triệu/phiên",
            metrics: [
              { label: "Tổng spend", value: "8 triệu" },
              { label: "GMV", value: "48 triệu" },
              { label: "ROAS", value: "6,0x" },
            ],
          },
          {
            name: "Mega Live — 2 phiên/tháng · 8 triệu/phiên",
            metrics: [
              { label: "Tổng spend", value: "16 triệu" },
              { label: "GMV", value: "115,2 triệu" },
              { label: "ROAS", value: "7,2x" },
            ],
          },
        ],
      },
      {
        heading: "Overall Performance",
        metrics: [
          { label: "Ad Spend", value: "40 triệu" },
          { label: "Total Live Sessions", value: "12" },
          { label: "Live Views", value: "148.000" },
          { label: "Product Clicks", value: "27.500" },
          { label: "Orders", value: "560" },
          { label: "Product Click → Order CVR", value: "2,04%" },
          { label: "AOV", value: "420.000 VNĐ" },
          { label: "GMV", value: "235,2 triệu" },
          { label: "ROAS", value: "5,88x" },
        ],
      },
    ],
  },
  // ---- GG Ads — no case study supplied yet ----
];

// ---------- Event Management: skills overview + individual event case studies ----------
export const eventOverviewHeading: Bilingual = {
  en: "Event Planning & Activation",
  vi: "Event Planning & Activation",
};
export const eventOverviewSkills: Bilingual[] = [
  { en: "Event concept & planning", vi: "Xây concept & kế hoạch triển khai" },
  { en: "Budget & vendor management", vi: "Quản lý ngân sách & nhà cung cấp" },
  { en: "Timeline / run sheet / manpower coordination", vi: "Timeline / run sheet / điều phối nhân sự" },
  { en: "Production & POSM", vi: "Production & POSM" },
  { en: "Workshop, seminar & webinar organization (in-person and online)", vi: "Tổ chức workshop, seminar & webinar (trực tiếp và trực tuyến)" },
  { en: "Speaker/KOL and content agenda coordination", vi: "Điều phối diễn giả/KOL và agenda nội dung" },
  { en: "On-ground execution", vi: "Điều phối onsite" },
  { en: "Post-event reporting", vi: "Tổng hợp báo cáo sau chương trình" },
];

// One case study per event. `category` is the small eyebrow tag ("EVENT /
// BRAND ACTIVATION"), `scope` is the arrow-chain summary line, and
// `gallery` holds the 3-5 real photos per event (overview, booth/backdrop,
// attendees, activation, team) — placeholders here, swap the `src` values
// for real photos and this renders unchanged. Prepared 3 in advance per
// request; add more objects to this array for further events.
export type EventCaseStudy = {
  slug: string;
  category: string;
  title: Bilingual;
  objective: Bilingual;
  role: Bilingual;
  scope: string;
  responsibilities: Bilingual[];
  results: Bilingual[];
  gallery: (Pic & { caption: Bilingual })[];
};

const eventGallery = (n: string, exts: string[] = []): (Pic & { caption: Bilingual })[] => [
  { ...pic(`/photos/07-event-management/${n}/01-overview.${exts[0] ?? "svg"}`), caption: { en: "Event overview", vi: "Toàn cảnh sự kiện" } },
  { ...pic(`/photos/07-event-management/${n}/02-booth.${exts[1] ?? "svg"}`), caption: { en: "Booth / backdrop", vi: "Booth / backdrop" } },
  { ...pic(`/photos/07-event-management/${n}/03-attendees.${exts[2] ?? "svg"}`), caption: { en: "Attendees", vi: "Khách tham dự" } },
  { ...pic(`/photos/07-event-management/${n}/04-activation.${exts[3] ?? "svg"}`), caption: { en: "Activation", vi: "Hoạt động activation" } },
  { ...pic(`/photos/07-event-management/${n}/05-team.${exts[4] ?? "svg"}`), caption: { en: "On the ground", vi: "Đội ngũ vận hành" } },
];

const placeholderScope = "Concept → Planning → Budget → Supplier → Production → Operation → Reporting";
const placeholderResponsibilities: Bilingual[] = [
  { en: "Build the concept & rollout plan", vi: "Xây concept & kế hoạch triển khai" },
  { en: "Set timeline, checklist, and manpower assignment", vi: "Lập timeline, checklist và phân công nhân sự" },
  { en: "Manage budget & vendors", vi: "Quản lý ngân sách & nhà cung cấp" },
  { en: "Coordinate production: backdrop, booth, POSM, gifts...", vi: "Điều phối production: backdrop, booth, POSM, quà tặng..." },
  { en: "Coordinate onsite and handle issues as they come up", vi: "Điều phối onsite và xử lý phát sinh" },
  { en: "Compile results after the program", vi: "Tổng hợp kết quả sau chương trình" },
];
export const eventCaseStudies: EventCaseStudy[] = [
  {
    slug: "event-01",
    category: "EVENT / PRODUCT LAUNCH",
    title: { en: "Wolfoo x Bell Home — Launch Event", vi: "Wolfoo x Bell Home — Lễ Ra Mắt" },
    objective: {
      en: "Launch the Wolfoo Baby Bell Home mother-and-baby line at retail — build awareness, drive on-the-spot trial, and give the new line a strong first public moment.",
      vi: "Ra mắt dòng sản phẩm mẹ & bé Wolfoo Baby Bell Home tại điểm bán — xây độ phủ thương hiệu, thúc đẩy dùng thử tại chỗ và tạo dấu ấn ra mắt mạnh mẽ cho dòng sản phẩm mới.",
    },
    role: { en: "Brand Marketing Lead", vi: "Brand Marketing Lead" },
    scope: placeholderScope,
    responsibilities: [
      { en: "Build the launch concept & rollout plan with the Wolfoo IP partner", vi: "Xây dựng concept ra mắt & kế hoạch triển khai cùng đối tác bản quyền Wolfoo" },
      { en: "Set timeline, checklist, and manpower assignment for the mall activation", vi: "Lập timeline, checklist và phân công nhân sự cho hoạt động tại mall" },
      { en: "Manage budget & vendors: stage, booth, entertainment program, gifting", vi: "Quản lý ngân sách & nhà cung cấp: sân khấu, booth, chương trình giải trí, quà tặng" },
      { en: "Coordinate production: backdrop, booth, POSM, sampling stock", vi: "Điều phối production: backdrop, booth, POSM, hàng sample" },
      { en: "Coordinate onsite on event day and handle issues as they came up", vi: "Điều phối onsite trong ngày sự kiện và xử lý phát sinh" },
      { en: "Compile results and press/media coverage after the program", vi: "Tổng hợp kết quả và các tin bài truyền thông sau chương trình" },
    ],
    results: [
      { en: "Held at the Future Atrium, Aeon Mall Hà Đông, drawing hundreds of families on the day", vi: "Tổ chức tại Future Atrium, Aeon Mall Hà Đông, thu hút hàng trăm gia đình tham dự trực tiếp" },
      { en: "Puppet show, acrobatic performance, games, and a lucky wheel kept the family audience engaged", vi: "Múa rối, xiếc, minigame và vòng quay may mắn giữ chân đối tượng gia đình xuyên suốt sự kiện" },
      { en: "Over 1,000 gifts given out; free hands-on product trial at the booth", vi: "Trao hơn 1.000 phần quà; cho khách trải nghiệm sản phẩm miễn phí tại booth" },
      { en: "Covered by VTV1; the wider launch reached an estimated 100,000 visitors across retail activation", vi: "Được VTV1 đưa tin; toàn chương trình retail activation của đợt ra mắt tiếp cận ước tính 100.000 lượt khách" },
    ],
    gallery: eventGallery("event-01", ["webp", "webp", "webp", "webp", "webp"]),
  },
  {
    slug: "event-02",
    category: "EVENT / SPONSORSHIP",
    title: { en: "Kalite x Women Ekiden Running", vi: "Kalite x Women Ekiden Running" },
    objective: {
      en: "Position Kalite alongside an active, health-conscious lifestyle by sponsoring a women's community relay race — reaching a female audience aligned with the brand's kitchen and home appliance line.",
      vi: "Gắn hình ảnh Kalite với lối sống chủ động, khoẻ mạnh thông qua tài trợ một giải chạy tiếp sức cộng đồng dành cho nữ giới — tiếp cận đúng nhóm khách hàng nữ phù hợp với ngành hàng gia dụng nhà bếp của thương hiệu.",
    },
    role: { en: "Brand Marketing Lead", vi: "Brand Marketing Lead" },
    scope: placeholderScope,
    responsibilities: [
      { en: "Negotiate and manage the Platinum sponsorship package with the race organizer", vi: "Đàm phán và quản lý gói tài trợ Platinum với ban tổ chức giải chạy" },
      { en: "Plan Kalite's on-site brand presence: booth, product display, branding across the race route", vi: "Lên kế hoạch hiện diện thương hiệu tại sự kiện: booth, trưng bày sản phẩm, nhận diện dọc đường chạy" },
      { en: "Coordinate content and social amplification around race day", vi: "Điều phối nội dung và lan toả truyền thông quanh ngày diễn ra giải chạy" },
      { en: "Coordinate onsite on event day and handle issues as they came up", vi: "Điều phối onsite trong ngày sự kiện và xử lý phát sinh" },
      { en: "Compile results after the program", vi: "Tổng hợp kết quả sau chương trình" },
    ],
    results: [
      { en: "Kalite Vietnam took the Platinum sponsor slot for Women Ekiden Running, season 3", vi: "Kalite Việt Nam giữ vị trí Nhà tài trợ Platinum cho giải Women Ekiden Running mùa 3" },
      { en: "Add attendee / running-club participation count here", vi: "Thêm số lượng người tham dự / câu lạc bộ chạy tham gia" },
      { en: "Add reach across race-day content and partner coverage here", vi: "Thêm số liệu tiếp cận nội dung ngày chạy và các kênh đối tác" },
    ],
    gallery: eventGallery("event-02", ["webp", "webp", "webp", "webp", "webp"]),
  },
  {
    slug: "event-03",
    category: "EVENT / DISTRIBUTOR & DEALER",
    title: { en: "Distributor / Dealer Events", vi: "Sự Kiện Nhà Phân Phối / Đại Lý" },
    objective: {
      en: "Events built for the distribution channel, not the end consumer — conferences, year-end recognition programs, and dealer gatherings aimed at aligning the channel with business direction and rewarding performance.",
      vi: "Sự kiện dành cho hệ thống nhà phân phối/đại lý, không hướng tới người tiêu dùng cuối — hội nghị, lễ tổng kết cuối năm, chương trình ghi nhận đóng góp, nhằm gắn kết kênh phân phối với định hướng kinh doanh và khích lệ hiệu suất.",
    },
    role: { en: "Event Lead / Project Lead / Marketing Lead", vi: "Event Lead / Project Lead / Marketing Lead" },
    scope: placeholderScope,
    responsibilities: placeholderResponsibilities,
    results: [
      { en: "Add a short list of distributor/dealer programs and brands here", vi: "Thêm danh sách ngắn các chương trình nhà phân phối/đại lý và nhãn hàng" },
      { en: "Add typical scale here (100–500 guests, per the Core Capabilities stat)", vi: "Thêm quy mô thường gặp (100–500 khách, theo mục Core Capabilities)" },
    ],
    gallery: eventGallery("event-03"),
  },
  {
    slug: "event-04",
    category: "EVENT / WORKSHOP & WEBINAR",
    title: { en: "Workshop, Seminar & Webinar", vi: "Workshop, Seminar & Webinar" },
    objective: {
      en: "Knowledge-sharing programs — in-person workshops/seminars and online webinars — built to educate customers, distributors, or internal teams and support product/brand positioning.",
      vi: "Chương trình chia sẻ kiến thức — workshop/seminar trực tiếp và webinar trực tuyến — nhằm đào tạo khách hàng, nhà phân phối hoặc đội ngũ nội bộ, đồng thời hỗ trợ định vị sản phẩm/thương hiệu.",
    },
    role: { en: "Event Lead / Project Lead / Marketing Lead", vi: "Event Lead / Project Lead / Marketing Lead" },
    scope: "Concept & Agenda → Speaker/KOL → Venue or Platform → Registration → Production → Reporting",
    responsibilities: [
      { en: "Build the program concept, agenda, and content angle", vi: "Xây dựng concept chương trình, agenda và góc độ nội dung" },
      { en: "Identify and coordinate speakers/KOLs, including content and rehearsal", vi: "Tìm và điều phối diễn giả/KOL, bao gồm nội dung và tổng duyệt" },
      { en: "Set up the venue (in-person) or streaming platform (Zoom/Teams/Facebook Live) for online webinars", vi: "Chuẩn bị venue (trực tiếp) hoặc nền tảng streaming (Zoom/Teams/Facebook Live) cho webinar trực tuyến" },
      { en: "Manage registration, invitations, and attendee communication", vi: "Quản lý đăng ký, thư mời và liên lạc với người tham dự" },
      { en: "Moderate and handle technical support during the session, onsite or online", vi: "Điều phối và hỗ trợ kỹ thuật trong lúc diễn ra chương trình, cả trực tiếp lẫn trực tuyến" },
      { en: "Compile attendance, feedback, and follow-up materials after the program", vi: "Tổng hợp số liệu tham dự, feedback và tài liệu follow-up sau chương trình" },
    ],
    results: [
      { en: "Add a short list of workshops/webinars run and their audience here", vi: "Thêm danh sách ngắn các workshop/webinar đã tổ chức và đối tượng tham dự" },
      { en: "Add attendance / registration numbers here", vi: "Thêm số liệu đăng ký / tham dự" },
    ],
    gallery: eventGallery("event-04"),
  },
];

// Sketchbook spreads. `title` shows under each page and is fully editable
// here. `info` (year / role / tag) feeds the hover card and is pulled
// straight off the matching `projects` entry — one source of truth, no
// duplicated facts to drift out of sync.
export type SketchPage = Pic & {
  slug: string;
  title: Bilingual;
  info: { year: string; role: Bilingual; tag: Bilingual };
};
const sketch = (slug: string, title: Bilingual): SketchPage => {
  const p = projects.find((x) => x.slug === slug);
  if (!p || !p.role) throw new Error(`sketchbook: project "${slug}" is missing role/tag data`);
  return {
    ...pic(`/photos/02-hero-sketchbook/${selectedWorkNum[slug]}.webp`),
    slug,
    title,
    info: { year: p.year, role: p.role, tag: p.tag },
  };
};

export const sketchbook: SketchPage[] = [
  sketch("wolfoo-bellhome", { en: "Wolfoo x Bell Home", vi: "Wolfoo x Bell Home" }),
  sketch("ladi-group", { en: "Ladi Group", vi: "Ladi Group" }),
  sketch("kalite-kl530", { en: "Kalite KL530/KL531", vi: "Kalite KL530/KL531" }),
  sketch("cooken-agency", { en: "Cooken Agency", vi: "Cooken Agency" }),
];

export const photography: Pic[] = Array.from({ length: 6 }, (_, i) =>
  pic(`/photography/photo-0${i + 1}.svg`)
);

// ---------- play: category cards ----------
export type PlayCard = { title: Bilingual; href: string; note: Bilingual; thumb: string; reel?: string };
export const playSections: { label: Bilingual; cards: PlayCard[] }[] = [
  {
    // no real visual-art/photography content exists for Duc Nguyen — the
    // target pages (/work/art, /work/photography) stay exactly as they
    // were, only the card labels here changed to read as service offerings
    label: { en: "My Services", vi: "My Services" },
    cards: [
      {
        title: { en: "Social Content", vi: "Social Content" },
        href: "/work/art",
        note: { en: "Ongoing · Multi Social Media", vi: "Ongoing · Multi Social Media" },
        thumb: "/photos/10-my-services-covers/content.webp",
        reel: "/photos/10-my-services-covers/content.mp4",
      },
      {
        title: { en: "Media Production", vi: "Media Production" },
        href: "/work/photography",
        note: { en: "Ongoing · Livestream Services + Media Production", vi: "Ongoing · Livestream Services + Media Production" },
        thumb: "/photos/10-my-services-covers/media.webp",
        reel: "/photos/10-my-services-covers/media.mp4",
      },
      {
        title: { en: "Event Management", vi: "Event Management" },
        href: "/work/events",
        note: { en: "Ongoing · Brand Activation + Event Production", vi: "Ongoing · Brand Activation + Event Production" },
        thumb: "/photos/10-my-services-covers/event.webp",
        reel: "/photos/10-my-services-covers/event.mp4",
      },
      {
        title: { en: "Digital Ads / Performance", vi: "Digital Ads / Performance" },
        href: "/work/ads",
        note: { en: "Ongoing · Multi Social Ads", vi: "Ongoing · Multi Social Ads" },
        thumb: "/photos/10-my-services-covers/ads.webp",
        reel: "/photos/10-my-services-covers/ads.mp4",
      },
    ],
  },
  {
    label: { en: "Additional Projects", vi: "Dự án bổ sung" },
    cards: playProjects.map((p) => ({
      title: p.title,
      href: `/work/${p.slug}`,
      note: { en: `${p.year} · ${p.tag.en}`, vi: `${p.year} · ${p.tag.vi}` },
      thumb: p.images[0].src,
    })),
  },
];

// visual art CV — rendered on /work/art
export const artCV = {
  exhibitions: [
    { year: "2025", text: "Placeholder exhibition or feature — add your own credits here" },
    { year: "2026", text: "Placeholder exhibition or feature — add your own credits here" },
  ],
  published: [
    { year: "2025", text: "Placeholder exhibition or feature — add your own credits here" },
  ],
};

// ---------- inspiration (single full-bleed image) ----------
export const inspiration = pic("/photos/09-inspiration/01-inspiration.svg");

// ---------- card-set demo (fan on a project page) ----------
// Repurposed from the reference site's treehacks playing-card fan (a real
// hand-illustrated deck) — generic placeholder artwork instead. Left as-is:
// no real project in this content set asks for the card-fan treatment, so
// ProjectArticle's slug check for it never fires (harmless, out of scope).
const card = (file: string, title: string) => ({
  ...pic(`/work/projects/project-two/cards/${file}.svg`),
  title,
});

export const cardSetDemo = {
  back: pic("/work/projects/project-two/cards/back.svg"),
  faces: [
    card("card-1", "Placeholder Card 1"),
    card("card-2", "Placeholder Card 2"),
    card("card-3", "Placeholder Card 3"),
    card("card-4", "Placeholder Card 4"),
    card("card-5", "Placeholder Card 5"),
    card("card-6", "Placeholder Card 6"),
    card("card-7", "Placeholder Card 7"),
    card("card-8", "Placeholder Card 8"),
  ],
};

// the home page grid, in project order.
export type Row = { href: string; title: Bilingual; year: string; tag: Bilingual; thumb: Pic };
// Cover comes from the hero (sketchbook) image, not gallery slot 01 — a
// project without a hero entry falls back to its first gallery image.
const rowOf = (p: Project): Row => ({
  href: `/work/${p.slug}`,
  title: p.title,
  year: p.year,
  tag: p.tag,
  thumb: selectedWorkNum[p.slug] ? pic(`/photos/02-hero-sketchbook/${selectedWorkNum[p.slug]}.webp`) : p.images[0],
});

export const homeRows: Row[] = projects.map(rowOf);
