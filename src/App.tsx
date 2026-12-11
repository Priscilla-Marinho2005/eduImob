import { motion } from "framer-motion";
import {
  FaWhatsapp,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";

const WHATSAPP_NUMBER = "5581987360578";

const WHATSAPP_MESSAGE = encodeURIComponent(
  "Olá! Gostaria de mais informações sobre a Edu Imob."
);

const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

export default function App() {
  return (
    <main className="page relative isolate flex min-h-screen w-full flex-col overflow-hidden text-white">

      <div className="glow glow-blue" />
      <div className="glow glow-orange" />

      {/* Cabeçalho */}
      <header className="relative z-10 flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-8 sm:py-5 lg:px-16 lg:py-6">

        <motion.a
          href="#inicio"
          aria-label="Imobiliária Edu Imob - início"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center"
        >
          <img
            src="/logo-edu-imob.png"
            alt="Edu Imob"
            className="h-16 w-auto object-contain sm:h-20 lg:h-24"
          />
        </motion.a>

        <div className="flex shrink-0 items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-2 text-xs font-medium text-blue-100/85 backdrop-blur sm:px-4 sm:text-sm">
          <span className="status-dot" />
          <span>Site em atualização</span>
        </div>

      </header>

      {/* Conteúdo principal */}
      <section
        id="inicio"
        className="relative z-10 flex w-full flex-1 flex-col items-center justify-center px-5 py-12 text-center sm:px-8 sm:py-16 lg:px-16"
      >

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.1,
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="w-full"
        >

          <p className="font-display text-base font-semibold text-orange-400 sm:text-lg lg:text-xl">
            Imobiliária Edu Imob
          </p>

          <h1 className="font-display mx-auto mt-4 max-w-5xl text-[clamp(2.5rem,8vw,6.5rem)] font-extrabold leading-[1.05] tracking-[-0.045em]">
            Site em manutenção.
          </h1>

          <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-blue-100/75 sm:mt-6 sm:text-lg">
            Voltamos em breve. Fale com a gente pelo WhatsApp.
          </p>

        </motion.div>

        {/* Botão WhatsApp */}
        <motion.a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Entrar em contato com a Edu Imob pelo WhatsApp"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.98 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="whatsapp-button mt-8 inline-flex w-full max-w-[360px] items-center justify-center gap-3 rounded-xl px-5 py-4 text-sm font-bold text-white sm:mt-10 sm:px-7 sm:text-base"
        >

          <FaWhatsapp className="shrink-0 text-2xl" />

          Chamar no WhatsApp

          <FaArrowUpRightFromSquare className="ml-auto shrink-0 text-sm opacity-75" />

        </motion.a>

        <p className="mt-4 text-sm font-semibold text-blue-100/70">
          (81) 98736-0578
        </p>

      </section>

      {/* Rodapé */}
      <footer className="relative z-10 w-full border-t border-white/10 px-5 py-5 text-center text-xs leading-relaxed text-blue-100/50 sm:px-8 sm:text-sm lg:px-16">
        Imobiliária Edu Imob · Seu próximo endereço começa aqui.
      </footer>

    </main>
  );
}