import { useEffect, useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

const NEON = "#39ff14";
const FONT = "'Sora','Inter',system-ui,-apple-system,sans-serif";

const flavors = [
  { name: "ZERO Açúcar", tag: "O LANÇAMENTO", note: "Energia sem açúcar, lata preta 355ml que todo mundo reconhece de longe.", color: "#39ff14", img: "https://raw.githubusercontent.com/herbert-campos/caderneta-fiado/main/vibe-assets/sabores/zero.webp" },
  { name: "Original", tag: "O CLÁSSICO", note: "O clássico da casa — lata 269/473ml, PET 1L e 2L.", color: "#7CFC00", img: "https://raw.githubusercontent.com/herbert-campos/caderneta-fiado/main/vibe-assets/sabores/original.webp" },
  { name: "Melancia", tag: "REFRESCANTE", note: "Refrescante, cara de verão, gelada desce fácil.", color: "#ff2e63", img: "https://raw.githubusercontent.com/herbert-campos/caderneta-fiado/main/vibe-assets/sabores/melancia.webp" },
  { name: "Tropical", tag: "BRASILEIRO", note: "Sabor brasileiro, vai bem só com gelo.", color: "#ffb800", img: "https://raw.githubusercontent.com/herbert-campos/caderneta-fiado/main/vibe-assets/sabores/tropical.webp" },
  { name: "Maçã Verde", tag: "AZEDINHO", note: "Azedinho na medida, refrescante o tempo todo.", color: "#00e676", img: "https://raw.githubusercontent.com/herbert-campos/caderneta-fiado/main/vibe-assets/sabores/maca-verde.webp" },
  { name: "Blue Xtreme", tag: "FORA DO COMUM", note: "Pra quem foge do comum.", color: "#00b0ff", img: "https://raw.githubusercontent.com/herbert-campos/caderneta-fiado/main/vibe-assets/sabores/blue-xtreme.webp" },
  { name: "Pêssego + Morango", tag: "A MISTURA", note: "A mistura que seu corpo e sua mente pedem.", color: "#ff7043", img: "https://raw.githubusercontent.com/herbert-campos/caderneta-fiado/main/vibe-assets/sabores/pessego-morango.webp" },
  { name: "Laranja + Tangerina", tag: "CÍTRICO", note: "Cítrico, com gosto de Brasil.", color: "#ff9100", img: "https://raw.githubusercontent.com/herbert-campos/caderneta-fiado/main/vibe-assets/sabores/laranja-tangerina.webp" },
  { name: "Abacaxi + Coco", tag: "NOVO", note: "O novo sabor tropical da linha.", color: "#ffee58", img: "https://raw.githubusercontent.com/herbert-campos/caderneta-fiado/main/vibe-assets/sabores/abacaxi-coco.webp" },
  { name: "Açaí + Coco", tag: "BRASILIDADE", note: "Brasilidade em lata 473ml.", color: "#b388ff", img: "https://raw.githubusercontent.com/herbert-campos/caderneta-fiado/main/vibe-assets/sabores/acai-coco.webp" },
  { name: "Lichia", tag: "EXÓTICA", note: "Exótica e leve, diferente de tudo.", color: "#f48fb1", img: "https://raw.githubusercontent.com/herbert-campos/caderneta-fiado/main/vibe-assets/sabores/lichia.webp" },
  { name: "Boost ZERO", tag: "ZERO AÇÚCAR", note: "Pink, Mango, White e Purple Boost — zero açúcar.", color: "#e040fb", img: "https://raw.githubusercontent.com/herbert-campos/caderneta-fiado/main/vibe-assets/sabores/boost-zero.webp" },
];

/* ---------- fundo vivo: gradientes neon + bolhas + grade que reage ---------- */
function LivingBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hue, setHue] = useState(105);
  const [glow, setGlow] = useState({ x: 50, y: 30 });
  useEffect(() => {
    const onScroll = () => {
      const h = document.body.scrollHeight - window.innerHeight;
      const p = h > 0 ? window.scrollY / h : 0;
      setHue(105 + p * 235); // verde -> ciano -> roxo -> rosa conforme rola
    };
    const onMove = (e: PointerEvent) =>
      setGlow({ x: (e.clientX / window.innerWidth) * 100, y: (e.clientY / window.innerHeight) * 100 });
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    const cv = canvasRef.current; if (!cv) return;
    const ctx = cv.getContext("2d"); if (!ctx) return;
    let raf = 0; let W = 0, H = 0;
    const resize = () => { W = cv.width = window.innerWidth; H = cv.height = window.innerHeight; };
    resize(); window.addEventListener("resize", resize);
    const bubbles = Array.from({ length: 70 }, () => ({
      x: Math.random(), y: Math.random(), r: 1 + Math.random() * 4.5,
      s: 0.0006 + Math.random() * 0.0022, w: Math.random() * Math.PI * 2,
    }));
    const tick = () => {
      ctx.clearRect(0, 0, W, H);
      for (const b of bubbles) {
        b.y -= b.s; b.w += 0.02; if (b.y < -0.02) { b.y = 1.02; b.x = Math.random(); }
        const x = (b.x + Math.sin(b.w) * 0.008) * W, y = b.y * H;
        const g = ctx.createRadialGradient(x, y, 0, x, y, b.r * 3);
        g.addColorStop(0, "rgba(190,255,150,.85)");
        g.addColorStop(0.5, "rgba(57,255,20,.28)");
        g.addColorStop(1, "rgba(57,255,20,0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, b.r * 3, 0, Math.PI * 2); ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", resize);
    };
  }, []);
  return (
    <div aria-hidden style={{ position: "fixed", inset: 0, zIndex: 0, overflow: "hidden", pointerEvents: "none",
      background: `radial-gradient(1100px 700px at ${glow.x}% ${glow.y}%, hsla(${hue},100%,55%,.30), transparent 60%),
        radial-gradient(900px 650px at 85% 90%, hsla(${(hue + 90) % 360},100%,55%,.24), transparent 62%),
        radial-gradient(800px 600px at 8% 78%, hsla(${(hue + 180) % 360},100%,50%,.18), transparent 60%),
        linear-gradient(165deg,#04140a 0%,#02140f 34%,#07051c 68%,#12041a 100%)`,
      transition: "background .35s linear" }}>
      <div style={{ position: "absolute", inset: 0,
        backgroundImage: "linear-gradient(rgba(120,255,120,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(120,255,120,.055) 1px,transparent 1px)",
        backgroundSize: "54px 54px",
        maskImage: "radial-gradient(ellipse at 50% 40%,black 30%,transparent 85%)",
        WebkitMaskImage: "radial-gradient(ellipse at 50% 40%,black 30%,transparent 85%)" }} />
      <canvas ref={canvasRef} style={{ position: "absolute", inset: 0 }} />
    </div>
  );
}

/* ---------- seção do copo: lata real despejando no copo real ---------- */
function PourOnScroll() {
  const ref = useRef<HTMLElement>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    let raf = 0;
    let start = 0;
    const ease = (t: number) => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    // Linha do tempo automática (ciclo de 8,2s): pausa inicial, lata vira e
    // despeja em ~4,2s, copo cheio em pausa, volta suave e repete.
    const tick = (now: number) => {
      if (!start) start = now;
      const t = (now - start) % 8200;
      let v = 0;
      if (t < 400) v = 0;
      else if (t < 4600) v = ease((t - 400) / 4200);
      else if (t < 6800) v = 1;
      else if (t < 8000) v = 1 - ease((t - 6800) / 1200);
      else v = 0;
      setP(v);
      raf = requestAnimationFrame(tick);
    };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; start = 0; setP(0); };
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && !raf) raf = requestAnimationFrame(tick);
          else if (!e.isIntersecting && raf) stop();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  const tilt = -6 - p * 60;
  const fill = Math.round(p * 82);
  const pouring = p > 0.05 && p < 0.98;
  return (
    <section ref={ref} style={{ height: "100svh", position: "relative" }}>
      <div style={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", overflow: "hidden", padding: "12px 16px" }}>
        <h2 style={{ color: "#fff", fontSize: "clamp(32px,7.5vw,62px)", fontWeight: 900, letterSpacing: -1.5, textAlign: "center", margin: "0 0 4px", lineHeight: 1 }}>
          Serve gelada. <span style={{ color: NEON, textShadow: `0 0 28px ${NEON}` }}>Sempre.</span>
        </h2>
        <p style={{ color: "#cfe8c8", margin: "0 0 8px", fontWeight: 700, fontSize: 17 }}>Olha ela caindo no copo.</p>
        <div style={{ position: "relative", width: "min(94vw,450px)", height: "min(64svh,560px)" }}>
          <img src="https://raw.githubusercontent.com/herbert-campos/caderneta-fiado/main/vibe-assets/vibe-lata-real.jpg" alt="Lata V!be ZERO gelada" style={{
            position: "absolute", left: "0%", top: 0, height: "74%", zIndex: 3, borderRadius: 18,
            transform: `rotate(${tilt}deg)`, transformOrigin: "84% 10%",
            filter: `drop-shadow(0 0 30px ${NEON}66)`,
          }} />
          {pouring && (
            <>
              <div style={{
                position: "absolute", left: "55.5%", top: "15%", width: 9, height: `${54 - fill * 0.34}%`, zIndex: 2,
                background: "linear-gradient(90deg,rgba(141,255,58,.25),#8dff3a 35%,#eaffb0 50%,#39ff14 70%,rgba(57,255,20,.25))",
                borderRadius: 8, boxShadow: `0 0 26px ${NEON},0 0 60px ${NEON}88`,
              }} />
              {[...Array(10)].map((_, i) => (
                <span key={i} style={{
                  position: "absolute", left: `${54.6 + (i % 3) * 0.9}%`, top: "16%", zIndex: 2,
                  width: 5 + (i % 3) * 2, height: 9 + (i % 3) * 4, borderRadius: "50% 50% 60% 60%",
                  background: "linear-gradient(180deg,#eaffb0,#39ff14)", boxShadow: `0 0 12px ${NEON}`,
                  animation: `vibeDrop ${0.55 + (i % 4) * 0.13}s linear ${i * 0.09}s infinite`,
                }} />
              ))}
            </>
          )}
          <div style={{ position: "absolute", right: "2%", bottom: 0, height: "90%", aspectRatio: "760/1560", zIndex: 1 }}>
            <img src="https://raw.githubusercontent.com/herbert-campos/caderneta-fiado/main/vibe-assets/vibe-copo-real.jpg" alt="Copo com gelo" style={{ height: "100%", display: "block", borderRadius: 18, filter: "drop-shadow(0 0 26px rgba(120,255,190,.35))" }} />
            <div style={{
              position: "absolute", left: "7%", right: "7%", bottom: "4%", height: `${fill * 0.86}%`,
              background: "linear-gradient(180deg,rgba(215,255,140,.9),rgba(57,255,20,.78) 45%,rgba(16,140,0,.9))",
              mixBlendMode: "screen", borderRadius: "0 0 18px 18px", overflow: "hidden",
            }}>
              {[...Array(18)].map((_, i) => (
                <span key={i} style={{
                  position: "absolute", bottom: `${(i * 37) % 88}%`, left: `${(i * 53) % 90}%`,
                  width: 4 + (i % 4) * 2, height: 4 + (i % 4) * 2, borderRadius: "50%",
                  background: "rgba(255,255,255,.85)", animation: `vibeBubble ${1.3 + (i % 5) * 0.3}s ease-in infinite`,
                }} />
              ))}
            </div>
          </div>
        </div>
        <p style={{ color: NEON, fontWeight: 900, fontSize: 21, margin: "10px 0 0", textShadow: `0 0 18px ${NEON}88` }}>
          {fill >= 80 ? "Pronto. Agora é só virar. ⚡" : p < 0.05 ? "A V!be tá caindo no copo…" : `${Math.round(p * 100)}% da sua V!be`}
        </p>
      </div>
    </section>
  );
}

/* ---------- sabores: foto real + líquido escorrendo na interação ---------- */
function FlavorCard({ f }: { f: (typeof flavors)[number] }) {
  const [active, setActive] = useState(false);
  return (
    <article
      onMouseEnter={() => setActive(true)} onMouseLeave={() => setActive(false)}
      onClick={() => setActive((a) => !a)}
      style={{
        border: `1px solid ${f.color}${active ? "dd" : "55"}`, borderRadius: 24, padding: "22px 18px 20px",
        background: `radial-gradient(420px 300px at 50% 0%, ${f.color}30, transparent 65%), linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,.015))`,
        boxShadow: active ? `0 18px 60px ${f.color}55, inset 0 0 40px ${f.color}22` : `0 8px 34px rgba(0,0,0,.45)`,
        cursor: "pointer", transition: "box-shadow .3s, border-color .3s, transform .3s",
        transform: active ? "translateY(-5px)" : "none", overflow: "hidden", position: "relative",
        backdropFilter: "blur(6px)",
      }}>
      <div style={{ position: "relative", height: 262, display: "flex", justifyContent: "center" }}>
        <div style={{ position: "absolute", bottom: 6, width: 150, height: 26, borderRadius: "50%",
          background: `radial-gradient(ellipse, ${f.color}${active ? "cc" : "55"}, transparent 70%)`,
          filter: "blur(4px)", transition: "all .35s", transform: active ? "scale(1.35)" : "scale(1)" }} />
        <img src={f.img} alt={`Lata V!be ${f.name}`} loading="lazy" style={{
          height: 252, objectFit: "contain", position: "relative", zIndex: 2,
          transform: active ? "rotate(-34deg) translate(16px,-14px) scale(1.05)" : "rotate(0deg)",
          transformOrigin: "78% 8%", transition: "transform .45s cubic-bezier(.34,1.4,.5,1)",
          filter: `drop-shadow(0 14px 26px rgba(0,0,0,.65)) drop-shadow(0 0 ${active ? 26 : 10}px ${f.color}88)`,
        }} />
        {active && (
          <>
            <div style={{
              position: "absolute", left: "calc(50% + 62px)", top: 34, width: 7, height: 196, zIndex: 1,
              background: `linear-gradient(90deg,transparent,${f.color} 40%,#ffffffcc 52%,${f.color} 65%,transparent)`,
              borderRadius: 8, boxShadow: `0 0 20px ${f.color}`, animation: "vibeStream .28s ease-out",
              transformOrigin: "top",
            }} />
            {[...Array(9)].map((_, i) => (
              <span key={i} style={{
                position: "absolute", left: `calc(50% + ${58 + (i % 3) * 6}px)`, top: 40, zIndex: 1,
                width: 5 + (i % 3) * 2, height: 10 + (i % 3) * 5, borderRadius: "50% 50% 60% 60%",
                background: `linear-gradient(180deg,#ffffffdd,${f.color})`, boxShadow: `0 0 12px ${f.color}`,
                animation: `vibeDrop ${0.5 + (i % 4) * 0.12}s linear ${i * 0.08}s infinite`,
              }} />
            ))}
            {[...Array(7)].map((_, i) => (
              <span key={`s${i}`} style={{
                position: "absolute", left: `calc(50% + ${34 + i * 10}px)`, bottom: 22, zIndex: 3,
                width: 5, height: 5, borderRadius: "50%", background: f.color,
                boxShadow: `0 0 10px ${f.color}`,
                animation: `vibeSplash ${0.7 + (i % 3) * 0.15}s ease-out ${i * 0.06}s infinite`,
              }} />
            ))}
          </>
        )}
      </div>
      <span style={{ display: "inline-block", background: f.color, color: "#04140a", fontWeight: 900, fontSize: 11,
        letterSpacing: 1.6, padding: "5px 12px", borderRadius: 999 }}>{f.tag}</span>
      <h3 style={{ color: "#fff", margin: "12px 0 6px", fontSize: 24, fontWeight: 900, letterSpacing: -0.5 }}>{f.name}</h3>
      <p style={{ color: "#c9d6c4", margin: 0, fontSize: 15, lineHeight: 1.5, fontWeight: 500 }}>{f.note}</p>
      <p style={{ color: f.color, margin: "12px 0 0", fontWeight: 800, fontSize: 13, letterSpacing: 0.4 }}>
        {active ? "Escorrendo gelada… ⚡" : "Toca na lata pra ver escorrer ↓"}
      </p>
    </article>
  );
}

/* ---------- IA Vibe: botão flutuante + janela de chat ---------- */
type Msg = { role: "user" | "assistant"; text: string };

function renderRich(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**")
      ? <strong key={i} style={{ color: "#d8ffb0", fontWeight: 800 }}>{part.slice(2, -2)}</strong>
      : <span key={i}>{part.replace(/\*/g, "")}</span>);
}

function VibeChat({ open, setOpen }: { open: boolean; setOpen: (o: boolean) => void }) {
  const [msgs, setMsgs] = useState<Msg[]>([{ role: "assistant", text: "E aí! Sou a Vibe ⚡ Pergunta qualquer coisa — do sabor que combina com você até o sentido da vida. Manda ver." }]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => { scrollRef.current?.scrollTo({ top: 999999, behavior: "smooth" }); }, [msgs, busy, open]);
  const send = async () => {
    const text = input.trim(); if (!text || busy) return;
    setInput(""); setBusy(true);
    const next = [...msgs, { role: "user" as const, text }];
    setMsgs(next);
    try {
      const { data, error } = await supabase.functions.invoke("vibe-chat", { body: { messages: next } });
      if (error) throw error;
      setMsgs([...next, { role: "assistant", text: data?.reply || "Deu um branco aqui — tenta de novo?" }]);
    } catch {
      setMsgs([...next, { role: "assistant", text: "Minha energia oscilou aqui 😅 Tenta de novo em instantes." }]);
    } finally { setBusy(false); }
  };
  return (
    <>
      <button onClick={() => setOpen(!open)} aria-label="Falar com a Vibe" style={{
        position: "fixed", right: 18, bottom: 18, zIndex: 90, cursor: "pointer",
        display: "flex", alignItems: "center", gap: 9, padding: "14px 22px", borderRadius: 999,
        background: "linear-gradient(135deg,rgba(57,255,20,.28),rgba(0,229,255,.16))",
        border: `1.5px solid ${NEON}`, color: "#fff", fontFamily: FONT,
        fontWeight: 900, fontSize: 18, letterSpacing: 0.5,
        backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)",
        boxShadow: `0 0 26px ${NEON}88, 0 12px 36px rgba(0,0,0,.55), inset 0 0 18px ${NEON}44`,
        animation: "vibePulse 2.2s ease-in-out infinite",
      }}>
        <span style={{ width: 10, height: 10, borderRadius: "50%", background: NEON, boxShadow: `0 0 12px ${NEON}` }} />
        {open ? "Fechar" : "Vibe"}
        <span style={{ fontSize: 15 }}>⚡</span>
      </button>
      {open && (
        <div style={{
          position: "fixed", right: 14, bottom: 86, zIndex: 89, width: "min(94vw,400px)",
          height: "min(68svh,560px)", display: "flex", flexDirection: "column",
          borderRadius: 26, overflow: "hidden", fontFamily: FONT,
          background: "linear-gradient(170deg,rgba(10,32,14,.92),rgba(6,10,28,.94))",
          border: `1px solid ${NEON}88`, backdropFilter: "blur(18px)", WebkitBackdropFilter: "blur(18px)",
          boxShadow: `0 24px 70px rgba(0,0,0,.7), 0 0 44px ${NEON}44`,
          animation: "vibeChatIn .32s cubic-bezier(.34,1.3,.5,1)",
        }}>
          <div style={{ padding: "16px 20px 12px", borderBottom: `1px solid ${NEON}33`,
            background: `radial-gradient(320px 120px at 20% 0%, ${NEON}30, transparent 70%)` }}>
            <div style={{ color: "#fff", fontWeight: 900, fontSize: 21, letterSpacing: -0.4 }}>
              Fala com a <span style={{ color: NEON, textShadow: `0 0 16px ${NEON}` }}>Vibe</span> ⚡
            </div>
            <div style={{ color: "#a9c4a2", fontSize: 13, fontWeight: 600, marginTop: 2 }}>
              Inteligência da marca — qualquer pergunta do mundo.
            </div>
          </div>
          <div ref={scrollRef} style={{ flex: 1, overflowY: "auto", padding: "16px 14px", display: "flex", flexDirection: "column", gap: 10 }}>
            {msgs.map((m, i) => (
              <div key={i} style={{
                alignSelf: m.role === "user" ? "flex-end" : "flex-start", maxWidth: "86%",
                background: m.role === "user"
                  ? `linear-gradient(135deg,${NEON},#00e676)`
                  : "linear-gradient(160deg,rgba(255,255,255,.11),rgba(255,255,255,.05))",
                color: m.role === "user" ? "#04140a" : "#eef6ea",
                border: m.role === "user" ? "none" : "1px solid rgba(255,255,255,.12)",
                padding: "11px 15px", borderRadius: m.role === "user" ? "18px 18px 5px 18px" : "18px 18px 18px 5px",
                fontSize: 15.5, lineHeight: 1.55, fontWeight: m.role === "user" ? 700 : 500,
                whiteSpace: "pre-wrap", wordBreak: "break-word",
                boxShadow: m.role === "user" ? `0 6px 22px ${NEON}55` : "0 6px 18px rgba(0,0,0,.35)",
              }}>{renderRich(m.text)}</div>
            ))}
            {busy && (
              <div style={{ alignSelf: "flex-start", color: NEON, fontWeight: 800, fontSize: 14, padding: "6px 10px" }}>
                Vibe tá pensando<span style={{ animation: "vibeDots 1s steps(3) infinite" }}>…</span>
              </div>
            )}
          </div>
          <div style={{ display: "flex", gap: 8, padding: "12px 14px 16px", borderTop: `1px solid ${NEON}2a` }}>
            <input value={input} onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Pergunta qualquer coisa…"
              style={{ flex: 1, padding: "13px 16px", borderRadius: 16, border: "1px solid rgba(255,255,255,.18)",
                background: "rgba(255,255,255,.07)", color: "#fff", outline: "none",
                fontFamily: FONT, fontSize: 15, fontWeight: 600 }} />
            <button onClick={send} style={{
              background: `linear-gradient(135deg,${NEON},#00e676)`, color: "#04140a", fontWeight: 900,
              border: "none", borderRadius: 16, padding: "0 20px", cursor: "pointer",
              fontFamily: FONT, fontSize: 15, boxShadow: `0 6px 22px ${NEON}66`,
            }}>Enviar</button>
          </div>
        </div>
      )}
    </>
  );
}

/* ---------- onde encontrar: CEP real + mercados próximos ---------- */
type Place = { name: string; kind: string; lat: number; lon: number; dist: number; address: string };
const haversine = (a: number, b: number, c: number, d: number) => {
  const R = 6371, t = Math.PI / 180;
  const h = Math.sin(((c - a) * t) / 2) ** 2 + Math.cos(a * t) * Math.cos(c * t) * Math.sin(((d - b) * t) / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
};

function WhereToFind() {
  const [input, setInput] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [center, setCenter] = useState<{ lat: number; lon: number; label: string } | null>(null);
  const [places, setPlaces] = useState<Place[]>([]);

  const findPlaces = async (lat: number, lon: number, label: string) => {
    setCenter({ lat, lon, label });
    const d = 0.045;
    const viewbox = `${lon - d},${lat + d},${lon + d},${lat - d}`;
    const queries = [
      { q: "supermercado", kind: "Supermercado" },
      { q: "adega", kind: "Adega" },
      { q: "mercado", kind: "Mercado" },
    ];
    const found = new Map<string, Place>();
    for (const { q, kind } of queries) {
      try {
        const r = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&limit=20&countrycodes=br&bounded=1&viewbox=${viewbox}&q=${encodeURIComponent(q)}`,
          { headers: { Accept: "application/json" } });
        const data = await r.json();
        for (const x of data) {
          const name = x.name || x.display_name?.split(",")[0];
          if (!name) continue;
          const la = parseFloat(x.lat), lo = parseFloat(x.lon);
          const key = `${name.toLowerCase()}|${la.toFixed(3)}|${lo.toFixed(3)}`;
          if (!found.has(key)) found.set(key, {
            name, kind, lat: la, lon: lo, dist: haversine(lat, lon, la, lo),
            address: x.display_name?.split(",").slice(1, 4).join(",").trim() || "",
          });
        }
      } catch { /* segue com o que achou */ }
    }
    const list = [...found.values()].sort((a, b) => a.dist - b.dist).slice(0, 12);
    setPlaces(list);
    setStatus(list.length
      ? `${list.length} mercados e adegas perto de ${label} — confirme a disponibilidade da V!be na loja.`
      : `Não achei mercados mapeados perto de ${label}. Tenta uma cidade vizinha ou usa os botões de busca abaixo.`);
  };

  const search = async () => {
    const raw = input.trim(); if (!raw || busy) return;
    setBusy(true); setPlaces([]); setStatus("Procurando…");
    try {
      const digits = raw.replace(/\D/g, "");
      if (/^\d{8}$/.test(digits)) {
        const r = await fetch(`https://viacep.com.br/ws/${digits}/json/`);
        const cep = await r.json();
        if (cep.erro) { setStatus("Esse CEP não foi encontrado. Confere os números e tenta de novo."); return; }
        const label = `${cep.bairro ? cep.bairro + ", " : ""}${cep.localidade}/${cep.uf}`;
        setStatus(`CEP ${cep.cep} — ${cep.logradouro || ""} ${label}. Buscando mercados…`);
        const q = [cep.logradouro, cep.bairro, cep.localidade, cep.uf].filter(Boolean).join(", ");
        let g = await (await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=br&q=${encodeURIComponent(q)}`)).json();
        if (!g.length) g = await (await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=br&q=${encodeURIComponent(`${cep.localidade}, ${cep.uf}`)}`)).json();
        if (!g.length) { setStatus(`Achei o CEP (${label}), mas não consegui localizar no mapa.`); return; }
        await findPlaces(parseFloat(g[0].lat), parseFloat(g[0].lon), label);
      } else if (digits.length >= 5 && digits.length !== 8 && /^[\d-]+$/.test(raw)) {
        setStatus("CEP precisa ter 8 números — ex.: 09910-140.");
      } else {
        const g = await (await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=br&q=${encodeURIComponent(raw)}`)).json();
        if (!g.length) { setStatus("Não achei esse lugar. Tenta cidade + UF ou um CEP de 8 números."); return; }
        await findPlaces(parseFloat(g[0].lat), parseFloat(g[0].lon), raw);
      }
    } catch {
      setStatus("Deu um erro na busca. Tenta de novo em instantes.");
    } finally { setBusy(false); }
  };

  const geo = () => {
    if (!navigator.geolocation) { setStatus("Seu aparelho não liberou localização — digita o CEP."); return; }
    setBusy(true); setStatus("Pegando sua localização…");
    navigator.geolocation.getCurrentPosition(
      async (pos) => { try { await findPlaces(pos.coords.latitude, pos.coords.longitude, "você"); } finally { setBusy(false); } },
      () => { setBusy(false); setStatus("Não consegui pegar sua localização — digita seu CEP aqui embaixo."); },
      { timeout: 10000 });
  };

  return (
    <section style={{ position: "relative", padding: "96px 20px" }}>
      <div style={{ maxWidth: 860, margin: "0 auto", textAlign: "center" }}>
        <h2 style={{ color: "#fff", fontSize: "clamp(32px,6.5vw,56px)", fontWeight: 900, letterSpacing: -1.2, margin: "0 0 10px" }}>
          Onde tem <span style={{ color: NEON, textShadow: `0 0 26px ${NEON}` }}>V!be</span> perto de você?
        </h2>
        <p style={{ color: "#c9d6c4", fontSize: 17, fontWeight: 600, lineHeight: 1.55, maxWidth: 620, margin: "0 auto" }}>
          Coloca seu CEP e a gente mostra os supermercados e adegas da sua região no mapa.
          A disponibilidade varia por loja — confirme rapidinho antes de sair.
        </p>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center", marginTop: 28 }}>
          <input value={input} onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && search()}
            placeholder="Seu CEP (ex.: 09910-140) ou cidade" inputMode="numeric"
            style={{ flex: "1 1 280px", maxWidth: 380, padding: "16px 20px", borderRadius: 18,
              border: `1.5px solid ${NEON}66`, background: "rgba(255,255,255,.07)", color: "#fff",
              outline: "none", fontFamily: FONT, fontSize: 17, fontWeight: 700, backdropFilter: "blur(8px)" }} />
          <button onClick={search} disabled={busy} style={{
            background: `linear-gradient(135deg,${NEON},#00e676)`, color: "#04140a", fontWeight: 900,
            border: "none", borderRadius: 18, padding: "16px 28px", cursor: "pointer",
            fontFamily: FONT, fontSize: 16, boxShadow: `0 10px 34px ${NEON}66`, opacity: busy ? 0.6 : 1,
          }}>{busy ? "Procurando…" : "Achar minha V!be"}</button>
          <button onClick={geo} disabled={busy} style={{
            background: "rgba(255,255,255,.06)", color: NEON, fontWeight: 900,
            border: `1.5px solid ${NEON}`, borderRadius: 18, padding: "16px 22px", cursor: "pointer",
            fontFamily: FONT, fontSize: 16, backdropFilter: "blur(8px)",
          }}>📍 Minha localização</button>
        </div>
        {status && <p style={{ color: "#d8ffb0", fontWeight: 700, fontSize: 16, marginTop: 20 }}>{status}</p>}
        {center && (
          <div style={{ marginTop: 24, borderRadius: 24, overflow: "hidden", border: `1px solid ${NEON}55`,
            boxShadow: `0 18px 60px rgba(0,0,0,.6), 0 0 40px ${NEON}33` }}>
            <iframe title="Mapa da região" loading="lazy" style={{ width: "100%", height: 340, border: 0, display: "block" }}
              src={`https://www.google.com/maps?q=${center.lat},${center.lon}&z=14&output=embed`} />
          </div>
        )}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: 14, marginTop: 22, textAlign: "left" }}>
          {places.map((pl) => (
            <article key={`${pl.name}-${pl.lat}-${pl.lon}`} style={{
              border: `1px solid ${NEON}44`, borderRadius: 20, padding: "18px 18px 16px",
              background: `radial-gradient(340px 200px at 0% 0%, ${NEON}22, transparent 65%), linear-gradient(180deg,rgba(255,255,255,.07),rgba(255,255,255,.02))`,
              backdropFilter: "blur(8px)", boxShadow: "0 12px 36px rgba(0,0,0,.45)",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 10, alignItems: "flex-start" }}>
                <h3 style={{ color: "#fff", margin: 0, fontSize: 18, fontWeight: 900, lineHeight: 1.25 }}>{pl.name}</h3>
                <span style={{ background: NEON, color: "#04140a", fontWeight: 900, fontSize: 12,
                  padding: "4px 10px", borderRadius: 999, whiteSpace: "nowrap" }}>
                  {pl.dist < 1 ? `${Math.round(pl.dist * 1000)} m` : `${pl.dist.toFixed(1).replace(".", ",")} km`}
                </span>
              </div>
              <p style={{ color: "#a9c4a2", margin: "7px 0 0", fontSize: 13.5, fontWeight: 600, lineHeight: 1.45 }}>
                {pl.kind}{pl.address ? ` · ${pl.address}` : ""}
              </p>
              <div style={{ display: "flex", gap: 8, marginTop: 14, flexWrap: "wrap" }}>
                <a href={`https://www.google.com/maps/dir/?api=1&destination=${pl.lat},${pl.lon}`} target="_blank" rel="noreferrer"
                  style={{ background: NEON, color: "#04140a", fontWeight: 900, fontSize: 13.5,
                    padding: "10px 16px", borderRadius: 999, textDecoration: "none" }}>Como chegar →</a>
                <a href={`https://www.google.com/maps/search/${encodeURIComponent(`Vibe Energy Drink ${pl.name}`)}`} target="_blank" rel="noreferrer"
                  style={{ color: NEON, fontWeight: 900, fontSize: 13.5, padding: "10px 16px",
                    borderRadius: 999, border: `1.5px solid ${NEON}`, textDecoration: "none" }}>Procurar V!be aqui</a>
              </div>
            </article>
          ))}
        </div>
        <p style={{ color: "#7d9279", fontSize: 13, fontWeight: 600, marginTop: 20 }}>
          Mercados e adegas da região via OpenStreetMap. Não garantimos estoque — confirme a disponibilidade da V!be na loja.
        </p>
      </div>
    </section>
  );
}

export default function Index() {
  const [chatOpen, setChatOpen] = useState(false);
  return (
    <main style={{ position: "relative", color: "#fff", fontFamily: FONT, overflowX: "clip" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@500;700;800;900&display=swap');
        @keyframes vibeBubble{0%{transform:translateY(0);opacity:.2}70%{opacity:.95}100%{transform:translateY(-130px);opacity:0}}
        @keyframes vibeDrop{0%{transform:translateY(0) scaleY(.7);opacity:0}18%{opacity:1}100%{transform:translateY(185px) scaleY(1.25);opacity:0}}
        @keyframes vibeStream{from{transform:scaleY(0)}to{transform:scaleY(1)}}
        @keyframes vibeSplash{0%{transform:translateY(0) scale(1);opacity:1}100%{transform:translateY(-34px) scale(.3);opacity:0}}
        @keyframes vibePulse{0%,100%{box-shadow:0 0 22px ${NEON}77,0 12px 36px rgba(0,0,0,.55),inset 0 0 18px ${NEON}44}50%{box-shadow:0 0 44px ${NEON},0 12px 36px rgba(0,0,0,.55),inset 0 0 26px ${NEON}77}}
        @keyframes vibeChatIn{from{opacity:0;transform:translateY(26px) scale(.96)}to{opacity:1;transform:none}}
        @keyframes vibeDots{0%{opacity:.2}50%{opacity:1}100%{opacity:.2}}
        ::placeholder{color:#8fae8a;font-weight:600}
      `}</style>
      <LivingBackground />
      <div style={{ position: "relative", zIndex: 1 }}>
        <section style={{ position: "relative", height: "100svh", overflow: "hidden" }}>
          <video src="/vibe-hero.mp4" autoPlay muted loop playsInline poster="/vibe-poster.jpg"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
          <div style={{ position: "absolute", inset: 0,
            background: "linear-gradient(180deg,rgba(2,20,10,.55),transparent 38%,rgba(3,16,8,.72) 78%,rgba(4,20,10,.94))" }} />
          <div style={{ position: "relative", height: "100%", display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "flex-end", padding: "0 20px 9vh", textAlign: "center" }}>
            <span style={{ color: NEON, fontWeight: 900, letterSpacing: 4, fontSize: 13,
              textShadow: `0 0 18px ${NEON}` }}>NOVO · ZERO AÇÚCAR</span>
            <h1 style={{ fontSize: "clamp(46px,11.5vw,116px)", fontWeight: 900, lineHeight: 0.94,
              letterSpacing: -2, margin: "12px 0" }}>
              SUA ENERGIA.<br />
              <span style={{ color: NEON, textShadow: `0 0 38px ${NEON},0 0 90px ${NEON}88` }}>SUA V!BE.</span>
            </h1>
            <p style={{ color: "#e6f4df", maxWidth: 540, fontSize: 18, fontWeight: 600, lineHeight: 1.55, margin: 0 }}>
              A lata preta que todo mundo reconhece de longe. Gelada, zero açúcar e pronta pra virar seu ritual.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center", marginTop: 22 }}>
              <a href="#sabores" style={{ background: `linear-gradient(135deg,${NEON},#00e676)`, color: "#04140a",
                fontWeight: 900, padding: "16px 32px", borderRadius: 999, textDecoration: "none",
                fontSize: 16, boxShadow: `0 12px 40px ${NEON}77` }}>Conhecer os sabores</a>
              <button onClick={() => setChatOpen(true)} style={{ color: "#fff", fontWeight: 900, padding: "16px 32px",
                borderRadius: 999, border: `1.5px solid ${NEON}`, background: "rgba(57,255,20,.12)",
                cursor: "pointer", fontFamily: FONT, fontSize: 16, backdropFilter: "blur(10px)" }}>
                Falar com a Vibe ⚡</button>
            </div>
            <span style={{ color: "#b9d6ae", marginTop: 28, fontSize: 14, fontWeight: 700 }}>↓ rola que a V!be cai no copo</span>
          </div>
        </section>

        <PourOnScroll />

        <section id="sabores" style={{ position: "relative", padding: "96px 20px" }}>
          <h2 style={{ textAlign: "center", fontSize: "clamp(34px,6.5vw,58px)", fontWeight: 900,
            letterSpacing: -1.2, margin: "0 0 10px" }}>
            Escolhe a sua <span style={{ color: NEON, textShadow: `0 0 28px ${NEON}` }}>V!be</span>
          </h2>
          <p style={{ textAlign: "center", color: "#c9d6c4", fontSize: 17, fontWeight: 600, lineHeight: 1.55, margin: "0 auto", maxWidth: 640 }}>
            Lata 269ml e 473ml · PET 1L e 2L · ZERO 355ml — taurina, cafeína e vitaminas B2, B3, B5, B6 e B12.
            Toca numa lata e vê o líquido escorrer.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(238px,1fr))", gap: 18, maxWidth: 1140, margin: "40px auto 0" }}>
            {flavors.map((f) => <FlavorCard key={f.name} f={f} />)}
          </div>
        </section>

        <section style={{ position: "relative", padding: "40px 20px 96px", textAlign: "center" }}>
          <div style={{ maxWidth: 760, margin: "0 auto", borderRadius: 30, padding: "52px 28px",
            border: `1px solid ${NEON}66`, backdropFilter: "blur(10px)",
            background: `radial-gradient(560px 300px at 50% 0%, ${NEON}30, transparent 68%), linear-gradient(180deg,rgba(255,255,255,.07),rgba(255,255,255,.02))`,
            boxShadow: `0 22px 70px rgba(0,0,0,.55), 0 0 50px ${NEON}33` }}>
            <h2 style={{ fontSize: "clamp(30px,6vw,50px)", fontWeight: 900, letterSpacing: -1, margin: "0 0 10px" }}>
              Fala com a <span style={{ color: NEON, textShadow: `0 0 24px ${NEON}` }}>Vibe</span> ⚡
            </h2>
            <p style={{ color: "#c9d6c4", fontSize: 17, fontWeight: 600, lineHeight: 1.55, margin: "0 auto 26px", maxWidth: 520 }}>
              A inteligência da marca, aberta pra qualquer pergunta do mundo — do sabor ideal até o sentido da vida.
            </p>
            <button onClick={() => setChatOpen(true)} style={{
              background: `linear-gradient(135deg,${NEON},#00e676)`, color: "#04140a", fontWeight: 900,
              border: "none", borderRadius: 999, padding: "17px 38px", cursor: "pointer",
              fontFamily: FONT, fontSize: 17, boxShadow: `0 12px 42px ${NEON}77`,
            }}>Abrir conversa com a Vibe</button>
          </div>
        </section>

        <WhereToFind />

        <footer style={{ position: "relative", borderTop: `1px solid ${NEON}33`, padding: "60px 20px 110px", textAlign: "center",
          background: `radial-gradient(700px 320px at 50% 110%, ${NEON}2e, transparent 70%)` }}>
          <div style={{ color: NEON, fontWeight: 900, fontSize: 48, letterSpacing: -1.5, textShadow: `0 0 32px ${NEON}aa` }}>v!be</div>
          <p style={{ color: "#c9d6c4", fontWeight: 700, letterSpacing: 2, fontSize: 13 }}>ENERGY DRINK · BEBA GELADA. VIVA SUA VIBE.</p>
          <div style={{ display: "flex", gap: 20, justifyContent: "center", flexWrap: "wrap", marginTop: 16 }}>
            <a href="https://instagram.com/vibeenergydrink" target="_blank" rel="noreferrer" style={{ color: "#fff", fontWeight: 800 }}>Instagram @vibeenergydrink</a>
            <a href="https://vibeenergydrink.com.br" target="_blank" rel="noreferrer" style={{ color: "#fff", fontWeight: 800 }}>Site oficial</a>
            <a href="mailto:bluebevsac@gmail.com" style={{ color: "#fff", fontWeight: 800 }}>SAC: bluebevsac@gmail.com</a>
          </div>
          <p style={{ color: "#7d9279", fontSize: 12.5, fontWeight: 600, marginTop: 24 }}>
            Bebida não alcoólica. Idosos e pessoas com enfermidades devem consultar o médico antes de consumir.
          </p>
        </footer>
      </div>
      <VibeChat open={chatOpen} setOpen={setChatOpen} />
    </main>
  );
}
