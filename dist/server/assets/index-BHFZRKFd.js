import { P as reactExports, H as jsxRuntimeExports } from "./server-CJEdGTWq.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const mergeClasses = (...classes) => classes.filter((className, index, array) => {
  return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();
const toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const toCamelCase = (string) => string.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase()
);
const toPascalCase = (string) => {
  const camelCase = toCamelCase(string);
  return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};
var defaultAttributes = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
const hasA11yProp = (props) => {
  for (const prop in props) {
    if (prop.startsWith("aria-") || prop === "role" || prop === "title") {
      return true;
    }
  }
  return false;
};
const Icon = reactExports.forwardRef(
  ({
    color = "currentColor",
    size = 24,
    strokeWidth = 2,
    absoluteStrokeWidth,
    className = "",
    children,
    iconNode,
    ...rest
  }, ref) => reactExports.createElement(
    "svg",
    {
      ref,
      ...defaultAttributes,
      width: size,
      height: size,
      stroke: color,
      strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
      className: mergeClasses("lucide", className),
      ...!children && !hasA11yProp(rest) && { "aria-hidden": "true" },
      ...rest
    },
    [
      ...iconNode.map(([tag, attrs]) => reactExports.createElement(tag, attrs)),
      ...Array.isArray(children) ? children : [children]
    ]
  )
);
const createLucideIcon = (iconName, iconNode) => {
  const Component = reactExports.forwardRef(
    ({ className, ...props }, ref) => reactExports.createElement(Icon, {
      ref,
      iconNode,
      className: mergeClasses(
        `lucide-${toKebabCase(toPascalCase(iconName))}`,
        `lucide-${iconName}`,
        className
      ),
      ...props
    })
  );
  Component.displayName = toPascalCase(iconName);
  return Component;
};
const __iconNode$f = [
  [
    "path",
    {
      d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
      key: "1yiouv"
    }
  ],
  ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }]
];
const Award = createLucideIcon("award", __iconNode$f);
const __iconNode$e = [
  [
    "path",
    {
      d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
      key: "3c2336"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const BadgeCheck = createLucideIcon("badge-check", __iconNode$e);
const __iconNode$d = [
  ["path", { d: "m11 10 3 3", key: "fzmg1i" }],
  [
    "path",
    { d: "M6.5 21A3.5 3.5 0 1 0 3 17.5a2.62 2.62 0 0 1-.708 1.792A1 1 0 0 0 3 21z", key: "p4q2r7" }
  ],
  ["path", { d: "M9.969 17.031 21.378 5.624a1 1 0 0 0-3.002-3.002L6.967 14.031", key: "wy6l02" }]
];
const Brush = createLucideIcon("brush", __iconNode$d);
const __iconNode$c = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
];
const Clock = createLucideIcon("clock", __iconNode$c);
const __iconNode$b = [
  [
    "path",
    {
      d: "M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",
      key: "1vdc57"
    }
  ],
  ["path", { d: "M5 21h14", key: "11awu3" }]
];
const Crown = createLucideIcon("crown", __iconNode$b);
const __iconNode$a = [
  [
    "path",
    {
      d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
      key: "1r0f0z"
    }
  ],
  ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]
];
const MapPin = createLucideIcon("map-pin", __iconNode$a);
const __iconNode$9 = [
  ["path", { d: "M4 5h16", key: "1tepv9" }],
  ["path", { d: "M4 12h16", key: "1lakjw" }],
  ["path", { d: "M4 19h16", key: "1djgab" }]
];
const Menu = createLucideIcon("menu", __iconNode$9);
const __iconNode$8 = [
  [
    "path",
    {
      d: "M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",
      key: "1sd12s"
    }
  ]
];
const MessageCircle = createLucideIcon("message-circle", __iconNode$8);
const __iconNode$7 = [
  [
    "path",
    {
      d: "M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z",
      key: "e79jfc"
    }
  ],
  ["circle", { cx: "13.5", cy: "6.5", r: ".5", fill: "currentColor", key: "1okk4w" }],
  ["circle", { cx: "17.5", cy: "10.5", r: ".5", fill: "currentColor", key: "f64h9f" }],
  ["circle", { cx: "6.5", cy: "12.5", r: ".5", fill: "currentColor", key: "qy21gx" }],
  ["circle", { cx: "8.5", cy: "7.5", r: ".5", fill: "currentColor", key: "fotxhn" }]
];
const Palette = createLucideIcon("palette", __iconNode$7);
const __iconNode$6 = [
  [
    "path",
    {
      d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
      key: "9njp5v"
    }
  ]
];
const Phone = createLucideIcon("phone", __iconNode$6);
const __iconNode$5 = [
  ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
  ["path", { d: "M8.12 8.12 12 12", key: "1alkpv" }],
  ["path", { d: "M20 4 8.12 15.88", key: "xgtan2" }],
  ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
  ["path", { d: "M14.8 14.8 20 20", key: "ptml3r" }]
];
const Scissors = createLucideIcon("scissors", __iconNode$5);
const __iconNode$4 = [
  [
    "path",
    {
      d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
      key: "1s2grr"
    }
  ],
  ["path", { d: "M20 2v4", key: "1rf3ol" }],
  ["path", { d: "M22 4h-4", key: "gwowj6" }],
  ["circle", { cx: "4", cy: "20", r: "2", key: "6kqj1y" }]
];
const Sparkles = createLucideIcon("sparkles", __iconNode$4);
const __iconNode$3 = [
  [
    "path",
    {
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s"
    }
  ]
];
const Star = createLucideIcon("star", __iconNode$3);
const __iconNode$2 = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
];
const Users = createLucideIcon("users", __iconNode$2);
const __iconNode$1 = [
  ["path", { d: "M12.8 19.6A2 2 0 1 0 14 16H2", key: "148xed" }],
  ["path", { d: "M17.5 8a2.5 2.5 0 1 1 2 4H2", key: "1u4tom" }],
  ["path", { d: "M9.8 4.4A2 2 0 1 1 11 8H2", key: "75valh" }]
];
const Wind = createLucideIcon("wind", __iconNode$1);
const __iconNode = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
];
const X = createLucideIcon("x", __iconNode);
const links = [
  { href: "#sobre", label: "Sobre" },
  { href: "#servicos", label: "Serviços" },
  { href: "#depoimentos", label: "Depoimentos" },
  { href: "#contato", label: "Contato" }
];
function Navbar() {
  const [scrolled, setScrolled] = reactExports.useState(false);
  const [open, setOpen] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "header",
    {
      className: `fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? "py-3 glass" : "py-5 bg-transparent"}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "#top", className: "flex items-center gap-2 group", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "h-6 w-6 text-gold transition-transform group-hover:rotate-12" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display text-xl tracking-wide", children: [
              "Barbearia ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-gold", children: "Jessé" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "hidden md:flex items-center gap-8", children: links.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: l.href,
              className: "text-sm text-muted-foreground hover:text-gold transition-colors relative after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-gold after:transition-all hover:after:w-full",
              children: l.label
            },
            l.href
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: "#agendamento",
              className: "hidden md:inline-flex items-center justify-center rounded-full bg-gradient-gold px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-gold hover:scale-105 transition-transform",
              children: "Agendar"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              "aria-label": "Menu",
              onClick: () => setOpen(!open),
              className: "md:hidden p-2 text-foreground",
              children: open ? /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-6 w-6" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { className: "h-6 w-6" })
            }
          )
        ] }),
        open && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:hidden glass mt-3 mx-6 rounded-xl p-6 flex flex-col gap-4 animate-fade-in", children: [
          links.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: l.href,
              onClick: () => setOpen(false),
              className: "text-foreground/80 hover:text-gold transition-colors",
              children: l.label
            },
            l.href
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: "#agendamento",
              onClick: () => setOpen(false),
              className: "mt-2 inline-flex justify-center rounded-full bg-gradient-gold px-5 py-2.5 text-sm font-medium text-primary-foreground",
              children: "Agendar"
            }
          )
        ] })
      ]
    }
  );
}
function WhatsAppFloat() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "a",
    {
      href: "https://wa.me/5511963521713?text=Olá%2C%20gostaria%20de%20agendar%20um%20horário.",
      target: "_blank",
      rel: "noreferrer",
      "aria-label": "WhatsApp",
      className: "fixed bottom-6 right-6 z-50 inline-flex items-center justify-center h-14 w-14 rounded-full bg-[#25D366] text-white shadow-elegant animate-float hover:scale-110 transition-transform",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "h-7 w-7" })
    }
  );
}
const hero = "/assets/hero-B-HEZZZ9.jpg";
const services = [{
  icon: Scissors,
  name: "Corte Masculino",
  desc: "Corte desenhado conforme seu estilo e tipo de cabelo, com acabamento limpo e bem alinhado.",
  price: "R$ 30"
}, {
  icon: Wind,
  name: "Combo Completo",
  desc: "Corte + Barba + Sobrancelha: visual completo e harmonizado em uma única sessão.",
  price: "R$ 50"
}, {
  icon: Brush,
  name: "Escova",
  desc: "Escova e alinhamento dos fios para deixar o cabelo mais organizado, estiloso e com ótimo acabamento.",
  price: "R$ 50"
}, {
  icon: Palette,
  name: "Escova com Hidratação",
  desc: "Escova + tratamento hidratante intenso para cabelos ressecados e danificados.",
  price: "R$ 80"
}];
const testimonials = [{
  name: "Pedro Almeida",
  text: "Fiz corte e barba em um horário no fim da tarde e fui atendido sem atraso. O barbeiro entendeu bem o que eu queria e ajustou detalhes na hora.",
  role: "Cliente desde 2022"
}, {
  name: "Bruno Costa",
  text: "Levo meu filho aqui de vez em quando e o atendimento sempre é tranquilo. O ambiente é organizado, o resultado fica consistente e o agendamento funciona bem.",
  role: "Empresário"
}, {
  name: "Felipe Santos",
  text: "Gostei do capricho no acabamento e da atenção no corte. Também achei prático conseguir encaixar um horário antes do trabalho.",
  role: "Designer"
}, {
  name: "Ricardo Lima",
  text: "A experiência foi direta e sem exagero: atendimento educado, boa conversa e um corte que saiu exatamente como eu pedi.",
  role: "Advogado"
}];
function Index() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { id: "top", className: "min-h-screen bg-background text-foreground overflow-x-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Navbar, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Hero, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(About, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Services, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Testimonials, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Booking, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Contact, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Footer, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(WhatsAppFloat, {})
  ] });
}
function Hero() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative min-h-screen flex items-center overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: hero, alt: "Barbearia Jessé interior", className: "w-full h-full object-cover scale-105", width: 1920, height: 1080 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-background/60 via-background/70 to-background" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,oklch(0.1_0.005_60/0.9)_80%)]" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-auto max-w-6xl px-6 py-32 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-5xl sm:text-7xl lg:text-8xl font-medium leading-[1.05] animate-fade-up", children: [
        "Seu estilo ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-gold italic", children: "começa aqui." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-8 max-w-2xl mx-auto text-lg text-muted-foreground animate-fade-up", style: {
        animationDelay: "0.15s"
      }, children: "Estilo, precisão e atendimento de primeira em cada corte. Barba alinhada, acabamento impecável e uma experiência moderna que vai além da barbearia." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-12 flex flex-col sm:flex-row gap-4 justify-center animate-fade-up", style: {
        animationDelay: "0.3s"
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#agendamento", className: "inline-flex items-center justify-center rounded-full bg-gradient-gold px-8 py-4 text-sm font-semibold tracking-wide text-primary-foreground shadow-gold hover:scale-105 transition-transform", children: "Agendar Horário" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#servicos", className: "inline-flex items-center justify-center rounded-full border border-border px-8 py-4 text-sm font-semibold tracking-wide text-foreground hover:bg-secondary/60 transition-colors", children: "Conhecer Serviços" })
      ] })
    ] })
  ] });
}
function SectionTitle({
  kicker,
  title,
  sub
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto text-center mb-16", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-[0.3em] text-gold mb-4", children: kicker }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl sm:text-5xl", children: title }),
    sub && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 text-muted-foreground", children: sub })
  ] });
}
function About() {
  const items = [{
    icon: Award,
    title: "Atendimento Impecável",
    desc: "Cortes precisos, barba alinhada e acabamento impecável com experiência moderna."
  }, {
    icon: Users,
    title: "Profissional Experiente",
    desc: "Expertise em técnicas modernas para cortes precisos e cheios de estilo."
  }, {
    icon: Sparkles,
    title: "Ambiente Sofisticado",
    desc: "Simples, confortável e acolhedor para você se sentir à vontade."
  }, {
    icon: BadgeCheck,
    title: "Produtos de Alta Qualidade",
    desc: "Produtos de qualidade para o melhor cuidado com cabelo e barba."
  }];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "sobre", className: "relative py-32 px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-4xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-[0.3em] text-gold mb-4", children: "Sobre a Barbearia Jessé" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-4xl sm:text-5xl leading-tight", children: [
      "Tradição e ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-gold italic", children: "modernidade" }),
      " em cada corte."
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-muted-foreground leading-relaxed", children: "Há anos, Jessé transforma autoestima e estilo através de cortes modernos, técnica apurada e atendimento diferenciado. Unindo experiência, personalidade e um ambiente acolhedor, cada detalhe é pensado para oferecer muito mais que um simples corte." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5", children: items.map((it) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-xl p-5 hover:border-gold/40 transition-colors", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(it.icon, { className: "h-6 w-6 text-gold mb-3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: it.title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-sm text-muted-foreground", children: it.desc })
    ] }, it.title)) })
  ] }) });
}
function Services() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "servicos", className: "relative py-32 px-6 bg-secondary/20", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionTitle, { kicker: "Serviços", title: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      "Excelência em ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-gold italic", children: "cada serviço" })
    ] }), sub: "Do corte tradicional ao visual mais moderno — tudo feito do jeito que combina com você." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-6xl grid grid-cols-1 gap-6", children: services.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "group relative glass rounded-2xl p-8 overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:border-gold/50 hover:shadow-gold", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-12 -right-12 h-32 w-32 rounded-full bg-gradient-gold opacity-0 blur-3xl group-hover:opacity-20 transition-opacity" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(s.icon, { className: "h-9 w-9 text-gold mb-5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl", children: s.name }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: s.desc }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex items-end justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-widest text-muted-foreground", children: "a partir de" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-gradient-gold font-display text-3xl mt-1 font-bold", style: {
            fontFamily: "Arial, sans-serif"
          }, children: s.price })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#agendamento", className: "text-sm text-gold hover:underline", children: "Agendar →" })
      ] })
    ] }, s.name)) })
  ] });
}
function Testimonials() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "depoimentos", className: "py-32 px-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionTitle, { kicker: "Depoimentos", title: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      "O que dizem ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-gold italic", children: "nossos clientes" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-3xl space-y-6", style: {
      fontFamily: "Arial, sans-serif"
    }, children: testimonials.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-2xl p-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 mb-4", children: Array.from({
        length: 5
      }).map((_, k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "h-4 w-4 fill-gold text-gold" }, k)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm leading-relaxed", children: [
        '"',
        t.text,
        '"'
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-5 text-xs font-semibold", children: t.name })
    ] }, t.name)) })
  ] });
}
function Booking() {
  const [form, setForm] = reactExports.useState({
    nome: "",
    servico: services[0].name,
    data: "",
    hora: ""
  });
  const [erro, setErro] = reactExports.useState("");
  reactExports.useEffect(() => {
    if (erro) {
      setErro("");
    }
  }, [form.data, form.hora]);
  const onSubmit = (e) => {
    e.preventDefault();
    const hoje = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
    const agora = (/* @__PURE__ */ new Date()).getHours().toString().padStart(2, "0") + ":" + (/* @__PURE__ */ new Date()).getMinutes().toString().padStart(2, "0");
    if (form.data === hoje && form.hora <= agora) {
      setErro("Por favor, selecione um horário futuro para hoje!");
      return;
    }
    const msg = `Olá, gostaria de confirmar meu agendamento na barbearia.%0A%0A👤 Nome: ${form.nome}%0A📅 Data: ${form.data}%0A⏰ Horário: ${form.hora}%0A💈 Serviço: ${form.servico}%0A%0AAguardo confirmação.`;
    window.open(`https://wa.me/5511963521713?text=${msg}`, "_blank");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "agendamento", className: "py-32 px-6 bg-secondary/20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-5xl grid lg:grid-cols-2 gap-12 items-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-[0.3em] text-gold mb-4", children: "Agendamento" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-4xl sm:text-5xl leading-tight", children: [
        "Reserve seu ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-gold italic", children: "horário" }),
        " agora."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 text-muted-foreground", children: "Preencha os dados e confirme via WhatsApp. Rápido, simples e direto com Jessé." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 space-y-3 text-sm text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-4 w-4 text-gold" }),
          " Seg–Sáb: 8h às 20h / Dom e Feriados: 7h às 14h"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "h-4 w-4 text-gold" }),
          " +55 11 96352-1713"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-4 w-4 text-gold" }),
          " 396 Av. Taquandava — Cidade Ipava, São Paulo"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit, className: "glass rounded-3xl p-8 space-y-4", children: [
      erro && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 rounded-lg bg-red-500/20 border border-red-500/50 text-red-400 text-sm", children: erro }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Seu nome", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, value: form.nome, onChange: (e) => setForm({
        ...form,
        nome: e.target.value
      }), className: "w-full bg-background/40 border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-gold transition-colors", placeholder: "Nome completo" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Serviço", children: /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: form.servico, onChange: (e) => setForm({
        ...form,
        servico: e.target.value
      }), className: "w-full bg-background/40 border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-gold transition-colors", children: services.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { className: "bg-background", children: s.name }, s.name)) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Data", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, type: "date", min: (/* @__PURE__ */ new Date()).toISOString().split("T")[0], value: form.data, onChange: (e) => setForm({
          ...form,
          data: e.target.value
        }), className: "w-full bg-background/40 border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-gold transition-colors" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Horário", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, type: "time", min: "08:00", max: "20:00", value: form.hora, onChange: (e) => setForm({
          ...form,
          hora: e.target.value
        }), className: "w-full bg-background/40 border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-gold transition-colors" }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "w-full mt-2 inline-flex items-center justify-center rounded-full bg-gradient-gold px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-gold hover:scale-[1.02] transition-transform", children: "Confirmar via WhatsApp" })
    ] })
  ] }) });
}
function Field({
  label,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs uppercase tracking-widest text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2", children })
  ] });
}
function Contact() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "contato", className: "py-32 px-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionTitle, { kicker: "Contato", title: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      "Venha nos ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-gold italic", children: "visitar" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-6xl grid lg:grid-cols-2 gap-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-3xl overflow-hidden border border-border shadow-elegant h-[420px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("iframe", { title: "Mapa", src: "https://www.google.com/maps?q=396+Av.+Taquandava,+Cidade+Ipava,+São+Paulo&output=embed", className: "w-full h-full grayscale-[60%] contrast-110", loading: "lazy" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 gap-5 self-center", children: [{
        icon: MapPin,
        title: "Endereço",
        desc: "396 Av. Taquandava\nCidade Ipava, São Paulo"
      }, {
        icon: Phone,
        title: "Telefone",
        desc: "+55 11 96352-1713"
      }, {
        icon: Clock,
        title: "Horário",
        desc: "Seg–Sáb · 8h às 20h\nDom/Feriados · 7h às 14h"
      }, {
        icon: MessageCircle,
        title: "WhatsApp",
        desc: "Envie uma mensagem",
        link: "https://wa.me/5511963521713"
      }].map((c) => c.link ? /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: c.link, target: "_blank", rel: "noreferrer", className: "glass rounded-2xl p-6 hover:border-gold/40 transition-colors cursor-pointer", children: [
        c.title === "WhatsApp" ? /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { className: "h-6 w-6 text-gold mb-3", viewBox: "0 0 24 24", fill: "currentColor", xmlns: "http://www.w3.org/2000/svg", children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M20.52 3.48C18.25 1.28 15.3 0 12.15 0c-6.6 0-11.97 5.37-11.97 11.97 0 2.11.55 4.18 1.6 6.04L0 24l6.35-1.67c1.77 1.1 3.82 1.68 5.8 1.68 6.6 0 11.98-5.37 11.98-11.97 0-3.2-1.28-6.21-3.61-8.46zM12.15 21.77c-1.81 0-3.59-.49-5.14-1.4l-.37-.22-3.83 1.01 1.02-3.74-.24-.37c-1.08-1.72-1.65-3.72-1.65-5.77 0-5.5 4.47-9.98 9.98-9.98 2.66 0 5.17 1.04 7.06 2.93 1.9 1.89 2.95 4.4 2.95 7.07 0 5.5-4.48 9.98-9.98 9.98zm5.46-7.41c-.3-.15-1.8-.89-2.08-.99-.28-.1-.48-.15-.68.15-.2.3-.78.99-.96 1.19-.18.2-.35.22-.65.07-.3-.15-1.28-.47-2.44-1.51-.9-.81-1.51-1.8-1.69-2.1-.18-.3-.02-.47.13-.62.13-.13.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.025-.53-.075-.15-.68-1.64-.93-2.25-.25-.6-.5-.51-.68-.52-.18-.01-.38-.01-.58-.01-.2 0-.53.075-.81.38-.28.3-1.07 1.04-1.07 2.53 0 1.49 1.09 2.94 1.24 3.14.15.2 2.14 3.27 5.18 4.58.72.31 1.29.49 1.73.63.73.24 1.39.2 1.91.12.58-.09 1.8-.73 2.05-1.44.25-.71.25-1.32.175-1.44-.075-.12-.28-.2-.58-.35z" }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(c.icon, { className: "h-6 w-6 text-gold mb-3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: c.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground whitespace-pre-line", children: c.desc })
      ] }, c.title) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-2xl p-6 hover:border-gold/40 transition-colors", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(c.icon, { className: "h-6 w-6 text-gold mb-3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: c.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground whitespace-pre-line", children: c.desc })
      ] }, c.title)) })
    ] })
  ] });
}
function Footer() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "border-t border-border/60 py-14 px-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl grid md:grid-cols-3 gap-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "h-6 w-6 text-gold" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display text-xl", children: [
            "Barbearia ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-gold", children: "Jessé" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-sm text-muted-foreground max-w-xs", children: "Cortes precisos, atendimento acolhedor e um espaço pensado para quem cuida do estilo." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm uppercase tracking-widest text-gold mb-4", children: "Navegação" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2 text-sm text-muted-foreground", children: ["Sobre", "Serviços", "Agendamento", "Contato"].map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: `#${l.toLowerCase().replace("ç", "c").replace("ã", "a")}`, className: "hover:text-gold transition-colors", children: l }) }, l)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm uppercase tracking-widest text-gold mb-4", children: "Contato" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { "aria-label": "WhatsApp", href: "https://wa.me/5511963521713", className: "h-10 w-10 grid place-items-center rounded-full glass hover:text-gold transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "h-4 w-4" }) }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-7xl mt-12 pt-6 border-t border-border/60 text-xs text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
      "© ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      " Barbearia Jessé. Todos os direitos reservados."
    ] }) })
  ] });
}
export {
  Index as component
};
