import { useMemo, useState } from "react";
import "./styles.css";
import {
  ArrowRight,
  CalendarDays,
  Check,
  Clock3,
  Coffee,
  Info,
  MapPin,
  Menu as MenuIcon,
  Minus,
  Plus,
  Sparkles,
  Users,
} from "lucide-react";

const image = (path) => `/assets/images/${path}`;

const navItems = [
  ["#experience", "体験"],
  ["#menu", "メニュー"],
  ["#cats", "猫たち"],
  ["#access", "アクセス"],
  ["#reservation", "予約"],
];

const introCards = [
  ["EXPERIENCE", "猫と過ごす、上質な余白", "白い余白に身をゆだね、猫たちと優雅に過ごすサロンの時間。"],
  ["MENU", "季節の紅茶と小さな菓子", "香りのよい一杯と控えめな甘さを、静かな席で。"],
  ["CAST", "今日会える猫たち", "それぞれの気分に合わせて、自然に寄り添う住人たち。"],
  ["ACCESS", "表参道駅 徒歩四分", "白い路地の奥にある、予約制の小さなサロン。"],
];

const cats = [
  {
    name: "Mugi",
    jp: "むぎ",
    image: image("cats/mugi.png"),
    status: "在室中",
    mood: "穏やか",
    place: "窓辺のリネンチェア",
  },
  {
    name: "Sora",
    jp: "そら",
    image: image("cats/sora.png"),
    status: "在室中",
    mood: "好奇心",
    place: "ブックシェルフのそば",
  },
  {
    name: "Rin",
    jp: "りん",
    image: image("cats/rin.png"),
    status: "休憩多め",
    mood: "窓辺が好き",
    place: "サロン奥のクッション",
  },
  {
    name: "Haku",
    jp: "はく",
    image: image("cats/haku.png"),
    status: "在室中",
    mood: "昼寝上手",
    place: "真鍮ランプのそば",
  },
];

const menuGroups = [
  {
    title: "TEA",
    items: [
      ["白桃アールグレイ", "850"],
      ["ダージリン セカンドフラッシュ", "900"],
      ["和紅茶 静岡", "800"],
    ],
  },
  {
    title: "COFFEE",
    items: [
      ["ハンドドリップ", "850"],
      ["カフェラテ", "800"],
      ["エスプレッソトニック", "900"],
    ],
  },
  {
    title: "SWEETS",
    items: [
      ["季節のタルト", "900"],
      ["フィナンシェ", "450"],
      ["本日の小菓子", "400"],
    ],
  },
];

const times = ["14:00", "15:30", "17:00"];
const plans = ["60分 サロン利用", "90分 ゆったり滞在", "ペアシート"];

function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Salon de Neko トップ">
        <span className="brand-mark">
          <span>S</span>
          <span>N</span>
        </span>
        <span>
          <span className="brand-name">Salon de Neko</span>
          <span className="brand-sub">quiet cat cafe</span>
        </span>
      </a>
      <nav className="desktop-nav" aria-label="メインナビゲーション">
        {navItems.slice(0, 4).map(([href, label]) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>
      <a className="header-cta" href="#reservation">
        予約
      </a>
      <a className="mobile-menu" href="#reservation" aria-label="予約へ移動">
        <MenuIcon size={20} />
      </a>
    </header>
  );
}

function SectionTitle({ eyebrow, title, text, center = false }) {
  return (
    <div className={`section-title reveal ${center ? "is-center" : ""}`}>
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function App() {
  const [party, setParty] = useState(2);
  const [selectedTime, setSelectedTime] = useState("14:00");
  const [selectedPlan, setSelectedPlan] = useState(plans[1]);
  const [confirmed, setConfirmed] = useState(false);

  const summary = useMemo(
    () => `5月12日 ${selectedTime} / ${party}名 / ${selectedPlan}`,
    [party, selectedTime, selectedPlan],
  );

  return (
    <main id="top" className="min-h-screen">
      <Header />

      <section className="hero section-shell">
        <div className="hero-copy reveal">
          <span className="eyebrow">OMOTESANDO QUIET CAT CAFE</span>
          <h1>
            <span>静かな休日を、</span>
            <span>猫と。</span>
          </h1>
          <p>
            白い余白に、やわらかな気配。大人のための猫カフェです。季節の紅茶と小さな菓子を添えて、猫たちのペースに寄り添う時間をお過ごしください。
          </p>
          <div className="hero-actions">
            <a className="gold-button" href="#reservation">
              席を予約する <ArrowRight size={18} />
            </a>
            <a className="text-link" href="#experience">
              空間を見る <ArrowRight size={16} />
            </a>
          </div>
        </div>
        <div className="hero-image reveal">
          <img src={image("hero-interior.png")} alt="白を基調にした猫カフェの店内" />
        </div>
      </section>

      <section className="intro-grid section-shell" aria-label="Salon de Neko の概要">
        {introCards.map(([label, title, text]) => (
          <article className="intro-card reveal" key={label}>
            <span>{label}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </section>

      <section id="experience" className="section-shell section-pad">
        <SectionTitle
          eyebrow="EXPERIENCE"
          title="猫のいる静けさを、丁寧に。"
          text="入店から退店まで、声量も動きもゆっくりと。猫たちが自然に近づける余白を残しています。"
        />
        <div className="wide-photo reveal">
          <img src={image("experience-interior.png")} alt="自然光の入る猫カフェの席" />
        </div>
        <div className="steps-grid">
          {["受付", "席へご案内", "猫との時間", "ティーサービス"].map((step, index) => (
            <article className="step-card reveal" key={step}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{step}</h3>
            </article>
          ))}
        </div>
        <div className="two-column">
          <article className="feature-panel reveal">
            <Sparkles size={22} />
            <span>PRIVATE SEAT</span>
            <h3>窓辺のペアシート</h3>
            <p>自然光が心地よい窓辺の席。大切な人と、静かな時間を。</p>
          </article>
          <article className="feature-panel reveal">
            <Info size={22} />
            <span>QUIET RULES</span>
            <h3>猫のペースを大切に</h3>
            <p>無理に触れたり、追いかけたりせず、猫の気持ちに寄り添いましょう。</p>
          </article>
        </div>
      </section>

      <section id="cats" className="section-shell section-pad muted-band">
        <SectionTitle
          eyebrow="CAST"
          title="今日会える猫たち"
          text="それぞれの気分に合わせて、静かに寄り添うサロンの住人たち。"
          center
        />
        <div className="cat-grid">
          {cats.map((cat) => (
            <article className="cat-card reveal" key={cat.name}>
              <img src={cat.image} alt={`${cat.jp}のポートレート`} />
              <div>
                <span className="cat-status">{cat.status}</span>
                <h3>
                  {cat.name} <small>{cat.jp}</small>
                </h3>
                <p>{cat.mood}</p>
                <p className="cat-place">{cat.place}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="menu" className="section-shell section-pad menu-section">
        <SectionTitle
          eyebrow="MENU"
          title="季節の紅茶と小さな菓子"
          text="猫との時間に寄り添う、香りのよい一杯と控えめな甘さ。"
        />
        <div className="menu-layout">
          <div className="menu-photo reveal">
            <img src={image("menu-still-life.png")} alt="紅茶と焼き菓子のメニュー" />
          </div>
          <div className="menu-list reveal">
            {menuGroups.map((group) => (
              <article key={group.title}>
                <h3>{group.title}</h3>
                {group.items.map(([name, price]) => (
                  <div className="menu-row" key={name}>
                    <span>{name}</span>
                    <strong>¥{price}</strong>
                  </div>
                ))}
              </article>
            ))}
            <div className="salon-set">
              <Coffee size={22} />
              <div>
                <h3>サロンセット</h3>
                <p>紅茶または珈琲と小菓子。ゆったりとした時間のお供に。¥1,250</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="reservation" className="section-shell section-pad reservation-section">
        <SectionTitle eyebrow="RESERVATION" title="ご予約" text="静かな時間を、少し先の午後に。" />
        <div className="reservation-layout">
          <aside className="booking-steps reveal">
            {["日時・人数・プラン", "お客様情報", "予約内容の確認"].map((step, index) => (
              <div className="booking-step" key={step}>
                <span>{index + 1}</span>
                <p>{step}</p>
              </div>
            ))}
          </aside>
          <form
            className="booking-form reveal"
            onSubmit={(event) => {
              event.preventDefault();
              setConfirmed(true);
            }}
          >
            <label>
              <CalendarDays size={18} />
              来店日
              <input value="2026-05-12" readOnly />
            </label>
            <div className="choice-group">
              <span>
                <Clock3 size={18} /> 時間を選ぶ
              </span>
              <div className="choice-row">
                {times.map((time) => (
                  <button
                    className={selectedTime === time ? "is-selected" : ""}
                    type="button"
                    key={time}
                    onClick={() => setSelectedTime(time)}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
            <div className="party-control">
              <span>
                <Users size={18} /> 人数
              </span>
              <div>
                <button type="button" onClick={() => setParty(Math.max(1, party - 1))} aria-label="人数を減らす">
                  <Minus size={16} />
                </button>
                <strong>{party}名</strong>
                <button type="button" onClick={() => setParty(Math.min(4, party + 1))} aria-label="人数を増やす">
                  <Plus size={16} />
                </button>
              </div>
            </div>
            <div className="choice-group">
              <span>プラン</span>
              <div className="plan-row">
                {plans.map((plan) => (
                  <button
                    className={selectedPlan === plan ? "is-selected" : ""}
                    type="button"
                    key={plan}
                    onClick={() => setSelectedPlan(plan)}
                  >
                    {plan}
                  </button>
                ))}
              </div>
            </div>
            <div className="booking-summary">
              <p>{summary}</p>
              <button className="gold-button" type="submit">
                予約内容を確認する <Check size={18} />
              </button>
            </div>
            {confirmed && <p className="confirm-message">ご予約内容を受け付けました。確認メールをお送りします。</p>}
          </form>
          <aside className="reservation-note reveal">
            <img src={image("reservation-table.png")} alt="予約席のテーブル" />
            <div>
              <h3>ご利用について</h3>
              <p>中学生以上の方からご利用いただけます。香りの強いものはお控えください。</p>
            </div>
          </aside>
        </div>
      </section>

      <section id="access" className="section-shell section-pad access-section">
        <SectionTitle
          eyebrow="ACCESS"
          title="アクセス"
          text="表参道の静かな路地にある、白い小さなサロン。"
          center
        />
        <div className="access-layout">
          <img className="storefront reveal" src={image("access-storefront.png")} alt="Salon de Neko の外観" />
          <div className="map-panel reveal" aria-label="簡易地図">
            <span className="map-line horizontal" />
            <span className="map-line vertical" />
            <span className="map-line diagonal" />
            <span className="station">表参道駅 A4出口</span>
            <span className="pin">
              <MapPin size={18} /> Salon de Neko
            </span>
          </div>
        </div>
        <div className="access-info">
          {[
            ["ACCESS", "表参道駅 徒歩4分 / 東京都港区南青山 3-12-7"],
            ["営業時間", "10:00 - 19:00 / 最終入店 18:00"],
            ["定休日", "火曜日"],
            ["CONTACT", "03-0000-0000"],
          ].map(([label, value]) => (
            <div className="info-item reveal" key={label}>
              <span>{label}</span>
              <p>{value}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default App;
