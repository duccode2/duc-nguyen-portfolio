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
  footer: {
    en: "Brand Marketing & Integrated Communications Lead - connecting brand strategy with execution and real business results.",
    vi: "Brand Marketing & Integrated Communications Lead - kết nối chiến lược thương hiệu với thực thi và kết quả kinh doanh thật.",
  } as Bilingual,
  // plain strings: identical in both languages (already English terms /
  // a stylized all-caps line), so they don't need a Bilingual wrapper
  footerExpertise: "Brand Strategy · Campaign Execution · Content Direction · AI Workflow",
  footerCopyright: "© 2026 NGUYEN DINH DUC — PERSONAL PORTFOLIO · BRAND MARKETING · CAMPAIGN · CONTENT · AI WORKFLOW",
  nav: { work: "work", play: "play", inspiration: "inspiration" },
  labels: {
    projects: "Projects",
    art: "Art",
    sketchbook: "Sketchbook",
    photography: "Photography",
    experiments: "Experiments",
  },
};

// ---------- about ----------
export const about = {
  eyebrow: {
    en: "Brand Marketing & Integrated Communications Lead",
    vi: "Brand Marketing & Integrated Communications Lead",
  } as Bilingual,
  headshot: pic("/headshot.svg"),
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
  body: Bilingual[];
  list?: string[];
  images: Pic[];
  // case-study sections rendered after the intro — edit the writing here
  study?: { heading: Bilingual; body: Bilingual[] }[];
  links?: { label: string; href: string }[];
  // X post embedded in place of the hero image (video posts keep audio);
  // images[0] still supplies the home-card thumbnail
  tweet?: string;
};

const imgs = (slug: string, n: number) =>
  Array.from({ length: n }, (_, i) => pic(`/work/projects/${slug}/0${i + 1}.svg`));
// playProjects images live under /work/play/<slug>/ (not /work/projects/),
// matching where their placeholder SVGs actually are on disk — the original
// scaffold called `imgs("play/<slug>", n)` here, which built the wrong path
// (/work/projects/play/<slug>/...) and 400'd on every playProjects image;
// fixed as its own helper rather than perpetuating that bug.
const playImgs = (slug: string, n: number) =>
  Array.from({ length: n }, (_, i) => pic(`/work/play/${slug}/0${i + 1}.svg`));

export const projects: Project[] = [
  {
    slug: "wolfoo-bellhome",
    title: { en: "Wolfoo x Bell Home", vi: "Wolfoo x Bell Home" },
    year: "2025",
    tag: { en: "Product Launch & GTM", vi: "Ra mắt sản phẩm" },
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
    images: imgs("wolfoo-bellhome", 5),
  },
  {
    slug: "ladi-group",
    title: { en: "Ladi Group", vi: "Ladi Group" },
    year: "2025",
    tag: { en: "Marketing Operations", vi: "Vận hành Marketing" },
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
    images: imgs("ladi-group", 5),
  },
  {
    slug: "kalite-kl530",
    title: { en: "Kalite KL530/KL531", vi: "Kalite KL530/KL531" },
    year: "2023",
    tag: { en: "Product Marketing", vi: "Product Marketing" },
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
    images: imgs("kalite-kl530", 5),
  },
  {
    slug: "cooken-agency",
    title: { en: "Cooken Agency", vi: "Cooken Agency" },
    year: "2021",
    tag: { en: "Agency & Proposal", vi: "Agency & Proposal" },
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
    images: imgs("cooken-agency", 5),
  },
];

// ---------- play: the non-design work (experiments, research, etc.) ----------
// detail pages stay at /work/[slug]; they list under /play and link back there
export const playProjects: Project[] = [
  {
    slug: "vinfast-emobility",
    title: { en: "VinFast — E-mobility Social Content", vi: "VinFast — E-mobility Social Content" },
    year: "2024",
    tag: { en: "Social Content", vi: "Social Content" },
    body: [
      {
        en: "As a Brand Marketing Executive, I built the content plan and directly produced short-form visuals and videos for VinFast, translating the spirit of green mobility into a youthful, relatable lifestyle look for social media.",
        vi: "Trong vai trò Brand Marketing Executive, tôi lên content plan và trực tiếp triển khai visual/video ngắn cho VinFast, chuyển tinh thần di chuyển xanh thành hình ảnh lifestyle trẻ trung, gần gũi trên social.",
      },
    ],
    images: playImgs("vinfast-emobility", 1),
  },
  {
    slug: "pho-de-nhat",
    title: { en: "Pho De Nhat — Heritage Recipe Storytelling", vi: "Phở Đệ Nhất — Bí quyết gia truyền" },
    year: "2023",
    tag: { en: "Campaign Content", vi: "Campaign Content" },
    body: [
      {
        en: "As a Brand Marketing Executive, I planned and executed campaign content for Pho De Nhat: key message, Facebook, TikTok, KOL/KOC, key visual, and video built around the 'Heritage Recipe' story.",
        vi: 'Trong vai trò Brand Marketing Executive, tôi lập kế hoạch và thực thi campaign content cho Phở Đệ Nhất: key message, Facebook, TikTok, KOL/KOC, key visual và video xoay quanh câu chuyện "Bí quyết gia truyền".',
      },
    ],
    images: playImgs("pho-de-nhat", 1),
  },
  {
    slug: "dalat-hasfarm",
    title: { en: "Dalat Hasfarm — Digital Shelf Talker", vi: "Dalat Hasfarm — Digital Shelf Talker" },
    year: "2023",
    tag: { en: "Retail Content", vi: "Retail Content" },
    body: [
      {
        en: "As a Brand Marketing Executive, I planned point-of-sale content and directly developed the concept, storyboard, and CTA, coordinating motion production for Dalat Hasfarm's Digital Shelf Talker.",
        vi: "Trong vai trò Brand Marketing Executive, tôi lên kế hoạch nội dung tại điểm bán và trực tiếp phát triển concept, storyboard, CTA, phối hợp motion production cho Digital Shelf Talker của Dalat Hasfarm.",
      },
    ],
    images: playImgs("dalat-hasfarm", 1),
  },
  {
    slug: "lazada-sale-video",
    title: { en: "Lazada — Major Sale Video Campaign", vi: "Lazada — Video Campaign cho ngày sale lớn" },
    year: "2023",
    tag: { en: "Video Campaign", vi: "Video Campaign" },
    body: [
      {
        en: "As a Brand Marketing Executive, I planned production around the sale calendar and directly handled footage, voice-over, versioning, brand guidelines, and deadlines for Lazada's advertising videos.",
        vi: "Trong vai trò Brand Marketing Executive, tôi lập kế hoạch sản xuất theo lịch sale và trực tiếp xử lý footage, voice-over, version, brand guideline cùng deadline cho video quảng cáo Lazada.",
      },
    ],
    images: playImgs("lazada-sale-video", 1),
  },
  {
    slug: "van-don-sea-village",
    title: { en: "Van Don Sea Village — Destination Branding", vi: "Làng Nuôi Biển Vân Đồn — Thương hiệu điểm đến" },
    year: "2022",
    tag: { en: "Destination Branding", vi: "Destination Branding" },
    body: [
      {
        en: "As a Brand Marketing Specialist, I built the brand plan and directly developed the positioning, brand story, flagship model, introduction materials, and rollout roadmap for Van Don Sea Village.",
        vi: "Trong vai trò Brand Marketing Specialist, tôi xây brand plan và trực tiếp phát triển định vị, brand story, mô hình flagship, tài liệu giới thiệu cùng lộ trình triển khai cho Làng Nuôi Biển Vân Đồn.",
      },
    ],
    images: playImgs("van-don-sea-village", 1),
  },
  {
    slug: "catier-pet-food",
    title: { en: "Catier — Pet Food Brand Content", vi: "Catier — Brand đồ ăn cho thú cưng" },
    year: "2022",
    tag: { en: "Brand Content", vi: "Brand Content" },
    body: [
      {
        en: "As a Brand Marketing Executive, I built the content plan and directly executed briefs, social posters, product visuals, and sales messaging for Catier Pet Food.",
        vi: "Trong vai trò Brand Marketing Executive, tôi lên content plan và trực tiếp triển khai brief, social poster, product visual cùng sales message cho Catier Pet Food.",
      },
    ],
    images: playImgs("catier-pet-food", 1),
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

// Sketchbook spreads. `title` shows under each page and is fully editable here.
export type SketchPage = Pic & { title: Bilingual };
const sketch = (file: string, title: Bilingual): SketchPage => ({
  ...pic(`/work/sketchbook/${file}.svg`),
  title,
});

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
    // no real visual-art/photography content exists for Duc Nguyen — this
    // section (and its target pages) stays exactly as it was, unchanged
    label: { en: "Visual Explorations", vi: "Visual Explorations" },
    cards: [
      {
        title: { en: "Sketch Series", vi: "Sketch Series" },
        href: "/work/art",
        note: { en: "ongoing · mixed media", vi: "ongoing · mixed media" },
        thumb: "/art/art-01.svg",
      },
      {
        title: { en: "Photography", vi: "Photography" },
        href: "/work/photography",
        note: { en: "ongoing · film + digital", vi: "ongoing · film + digital" },
        thumb: "/photography/photo-01.svg",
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
export const inspiration = pic("/inspiration.svg");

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
const rowOf = (p: Project): Row => ({
  href: `/work/${p.slug}`,
  title: p.title,
  year: p.year,
  tag: p.tag,
  thumb: p.images[0],
});

export const homeRows: Row[] = projects.map(rowOf);
