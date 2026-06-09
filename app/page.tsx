"use client";

// ======================================================
// IMPORTS
// ======================================================

import { motion } from "framer-motion";

import {
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
} from "lucide-react";

import {
  useEffect,
  useRef,
  useState,
} from "react";

// ======================================================
// PAGE
// ======================================================

export default function Home() {
  // ======================================================
  // STATES
  // ======================================================

  const [mobileMenu, setMobileMenu] =
    useState(false);

  const [mousePosition, setMousePosition] =
    useState({
      x: 0,
      y: 0,
    });

  // ======================================================
  // HERO REF
  // ======================================================

  const heroRef =
    useRef<HTMLDivElement>(null);

  const leftCardRef =
    useRef<HTMLDivElement>(null);

  const rightCardRef =
    useRef<HTMLDivElement>(null);

  // ======================================================
  // MOUSE TRACK
  // ======================================================

  useEffect(() => {
    const handleMouseMove = (
      e: MouseEvent
    ) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener(
      "mousemove",
      handleMouseMove
    );

    return () => {
      window.removeEventListener(
        "mousemove",
        handleMouseMove
      );
    };
  }, []);

  // ======================================================
  // DVD MOTION
  // ======================================================

  useEffect(() => {
    const hero =
      heroRef.current;

    const leftCard =
      leftCardRef.current;

    const rightCard =
      rightCardRef.current;

    if (
      !hero ||
      !leftCard ||
      !rightCard
    )
      return;

    const heroWidth =
      hero.offsetWidth;

    const heroHeight =
      hero.offsetHeight;

    // ======================================================
    // LEFT CARD
    // ======================================================

    let leftX = 100;
    let leftY = 100;

    let leftDX = 0.45;
    let leftDY = 0.35;

    // ======================================================
    // RIGHT CARD
    // ======================================================

    let rightX =
      heroWidth - 420;

    let rightY = 350;

    let rightDX = -0.4;
    let rightDY = 0.3;

    // ======================================================
    // LOOP
    // ======================================================

    let animationFrame: number;

    const animate = () => {
      // ======================================================
      // LEFT CARD
      // ======================================================

      leftX += leftDX;
      leftY += leftDY;

      if (
        leftX <= 0 ||
        leftX >=
          heroWidth - 320
      ) {
        leftDX *= -1;
      }

      if (
        leftY <= 0 ||
        leftY >=
          heroHeight - 180
      ) {
        leftDY *= -1;
      }

      // ======================================================
      // RIGHT CARD
      // ======================================================

      rightX += rightDX;
      rightY += rightDY;

      if (
        rightX <= 0 ||
        rightX >=
          heroWidth - 320
      ) {
        rightDX *= -1;
      }

      if (
        rightY <= 0 ||
        rightY >=
          heroHeight - 180
      ) {
        rightDY *= -1;
      }

      // ======================================================
      // APPLY
      // ======================================================

      leftCard.style.transform = `
        translate(${leftX}px, ${leftY}px)
      `;

      rightCard.style.transform = `
        translate(${rightX}px, ${rightY}px)
      `;

      animationFrame =
        requestAnimationFrame(
          animate
        );
    };

    animate();

    return () => {
      cancelAnimationFrame(
        animationFrame
      );
    };
  }, []);

  // ======================================================
  // PROJECTS
  // ======================================================

  const projects = [
    {
      title:
        "Минималистичная квартира",
      category:
        "Жилой интерьер",
    },

    {
      title:
        "Современная кухня",
      category:
        "Премиум дизайн",
    },

    {
      title: "Luxury Villa",
      category: "Архитектура",
    },
  ];

  // ======================================================
  // RETURN
  // ======================================================

  return (
    <main className="relative overflow-hidden bg-black text-white">
      {/* ====================================================== */}
      {/* GLOW */}
      {/* ====================================================== */}

      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-30"
        style={{
          background: `radial-gradient(
            600px at ${mousePosition.x}px ${mousePosition.y}px,
            rgba(255,255,255,0.08),
            transparent 80%
          )`,
        }}
      />

      {/* ====================================================== */}
      {/* NAVBAR */}
      {/* ====================================================== */}

      <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-black/40 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          {/* LOGO */}

          <div className="text-lg font-semibold tracking-[0.3em]">
            INTERIOR
          </div>

          {/* DESKTOP */}

          <nav className="hidden items-center gap-10 text-sm text-zinc-300 md:flex">
            <a
              href="#projects"
              className="transition hover:text-white"
            >
              Проекты
            </a>

            <a
              href="#services"
              className="transition hover:text-white"
            >
              Услуги
            </a>

            <a
              href="#contacts"
              className="transition hover:text-white"
            >
              Контакты
            </a>
          </nav>

          {/* MOBILE */}

          <button
            className="md:hidden"
            onClick={() =>
              setMobileMenu(
                !mobileMenu
              )
            }
          >
            {mobileMenu ? (
              <X size={28} />
            ) : (
              <Menu size={28} />
            )}
          </button>
        </div>

        {/* MOBILE MENU */}

        {mobileMenu && (
          <div className="border-t border-white/10 bg-black/95 px-6 py-6 md:hidden">
            <div className="flex flex-col gap-6 text-lg">
              <a href="#projects">
                Проекты
              </a>

              <a href="#services">
                Услуги
              </a>

              <a href="#contacts">
                Контакты
              </a>
            </div>
          </div>
        )}
      </header>

      {/* ====================================================== */}
      {/* HERO */}
      {/* ====================================================== */}

      <section
        ref={heroRef}
        className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-32"
      >
        {/* ====================================================== */}
        {/* BACKGROUND ORBS */}
        {/* ====================================================== */}

        <div className="absolute left-[-200px] top-[100px] h-[500px] w-[500px] rounded-full bg-white/5 blur-[160px]" />

        <div className="absolute bottom-[-200px] right-[-100px] h-[500px] w-[500px] rounded-full bg-white/5 blur-[160px]" />

        {/* ====================================================== */}
        {/* DVD CARD 1 */}
        {/* ====================================================== */}

        <div
          ref={leftCardRef}
          className="
            absolute
            left-0
            top-0
            z-10
            hidden
            xl:block
            opacity-30
            will-change-transform
          "
        >
          <div className="rounded-[38px] border border-white/10 bg-white/5 p-10 backdrop-blur-2xl">
            <p className="text-sm text-zinc-400">
              UI / Interior
            </p>

            <h3 className="mt-3 text-4xl font-semibold">
              Minimal Studio
            </h3>
          </div>
        </div>

        {/* ====================================================== */}
        {/* DVD CARD 2 */}
        {/* ====================================================== */}

        <div
          ref={rightCardRef}
          className="
            absolute
            left-0
            top-0
            z-10
            hidden
            xl:block
            opacity-30
            will-change-transform
          "
        >
          <div className="rounded-[38px] border border-white/10 bg-white/5 p-10 backdrop-blur-2xl">
            <p className="text-sm text-zinc-400">
              Premium Design
            </p>

            <h3 className="mt-3 text-4xl font-semibold">
              Next Level
            </h3>
          </div>
        </div>

        {/* ====================================================== */}
        {/* HERO CONTENT */}
        {/* ====================================================== */}

        <div className="relative z-20 mx-auto flex max-w-7xl flex-col items-center text-center">
          {/* SMALL */}

          <motion.p
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
            }}
            className="mb-8 text-xs tracking-[0.45em] text-zinc-500 md:text-sm"
          >
            ПРЕМИАЛЬНЫЙ ДИЗАЙН
            ИНТЕРЬЕРОВ
          </motion.p>

          {/* TITLE */}

          <motion.h1
            initial={{
              opacity: 0,
              y: 60,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 1,
            }}
            className="
              max-w-6xl
              text-center
              text-5xl
              font-semibold
              leading-[0.9]
              tracking-tight
              md:text-7xl
              xl:text-[120px]
            "
          >
            Интерьеры,
            <br />
            которые создают
            <br />
            атмосферу
          </motion.h1>

          {/* DESCRIPTION */}

          <motion.p
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              delay: 0.5,
            }}
            className="
              mt-10
              max-w-3xl
              text-center
              text-base
              leading-8
              text-zinc-400
              md:text-xl
            "
          >
            Создаем современные
            пространства с акцентом
            на эстетику, комфорт и
            премиальное визуальное
            восприятие.
          </motion.p>

          {/* BUTTONS */}

          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              delay: 0.9,
            }}
            className="mt-14 flex flex-col gap-4 sm:flex-row"
          >
            <button className="rounded-full bg-white px-8 py-4 text-sm font-medium text-black transition hover:scale-105">
              Начать проект
            </button>

            <button className="rounded-full border border-white/10 px-8 py-4 text-sm font-medium text-white transition hover:border-white/40">
              Смотреть проекты
            </button>
          </motion.div>
        </div>
      </section>

      {/* ====================================================== */}
      {/* PROJECTS */}
      {/* ====================================================== */}

      <section
        id="projects"
        className="mx-auto max-w-7xl px-6 py-32"
      >
        <div className="mb-20 text-center">
          <p className="mb-5 text-xs tracking-[0.4em] text-zinc-500">
            НАШИ ПРОЕКТЫ
          </p>

          <h2 className="text-4xl font-semibold md:text-6xl">
            Эстетика
            <br />
            современного пространства
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {projects.map(
            (
              project,
              index
            ) => (
              <motion.div
                whileHover={{
                  y: -10,
                }}
                key={index}
                className="group overflow-hidden rounded-[32px] border border-white/10 bg-zinc-900"
              >
                <div className="h-[420px] overflow-hidden">
                  <div className="flex h-full items-center justify-center bg-gradient-to-br from-zinc-800 to-black text-zinc-500 transition duration-700 group-hover:scale-110">
                    IMAGE / VIDEO
                  </div>
                </div>

                <div className="p-8">
                  <p className="text-sm text-zinc-500">
                    {
                      project.category
                    }
                  </p>

                  <h3 className="mt-3 text-2xl font-semibold">
                    {
                      project.title
                    }
                  </h3>

                  <button className="mt-8 flex items-center gap-2 text-sm text-zinc-300 transition hover:text-white">
                    Смотреть проект

                    <ArrowRight
                      size={16}
                    />
                  </button>
                </div>
              </motion.div>
            )
          )}
        </div>
      </section>

      {/* ====================================================== */}
      {/* SERVICES */}
      {/* ====================================================== */}

      <section
        id="services"
        className="mx-auto max-w-7xl px-6 py-32"
      >
        <div className="mb-20 text-center">
          <p className="mb-5 text-xs tracking-[0.4em] text-zinc-500">
            УСЛУГИ
          </p>

          <h2 className="text-4xl font-semibold md:text-6xl">
            Полный цикл
            <br />
            интерьерного дизайна
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {[
            "Дизайн интерьера",
            "3D визуализация",
            "Авторский надзор",
          ].map(
            (
              service,
              index
            ) => (
              <motion.div
                whileHover={{
                  y: -8,
                }}
                key={index}
                className="rounded-[32px] border border-white/10 bg-zinc-900/70 p-10 backdrop-blur-xl"
              >
                <div className="mb-8 h-14 w-14 rounded-2xl bg-white/10" />

                <h3 className="text-2xl font-semibold">
                  {service}
                </h3>

                <p className="mt-5 leading-7 text-zinc-400">
                  Современные
                  решения с
                  премиальной
                  подачей и
                  вниманием к
                  каждой детали
                  проекта.
                </p>
              </motion.div>
            )
          )}
        </div>
      </section>

      {/* ====================================================== */}
      {/* CONTACTS */}
      {/* ====================================================== */}

      <section
        id="contacts"
        className="mx-auto max-w-7xl px-6 py-32"
      >
        <div className="rounded-[40px] border border-white/10 bg-zinc-900/70 p-10 backdrop-blur-xl md:p-20">
          <div className="grid gap-16 md:grid-cols-2">
            {/* LEFT */}

            <div>
              <p className="mb-5 text-xs tracking-[0.4em] text-zinc-500">
                КОНТАКТЫ
              </p>

              <h2 className="text-4xl font-semibold md:text-6xl">
                Давайте
                создадим
                <br />
                ваш интерьер
              </h2>

              <p className="mt-8 max-w-xl leading-8 text-zinc-400">
                Свяжитесь с нами
                для обсуждения
                проекта, расчета
                стоимости и
                создания
                уникального
                пространства.
              </p>
            </div>

            {/* RIGHT */}

            <div className="space-y-8">
              <div className="flex items-center gap-5">
                <Phone className="text-zinc-400" />

                <div>
                  <p className="text-sm text-zinc-500">
                    Телефон
                  </p>

                  <h3 className="text-xl font-medium">
                    +7 (999)
                    999-99-99
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <Mail className="text-zinc-400" />

                <div>
                  <p className="text-sm text-zinc-500">
                    Email
                  </p>

                  <h3 className="text-xl font-medium">
                    studio@email.com
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <MapPin className="text-zinc-400" />

                <div>
                  <p className="text-sm text-zinc-500">
                    Город
                  </p>

                  <h3 className="text-xl font-medium">
                    Москва
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================== */}
      {/* FOOTER */}
      {/* ====================================================== */}

      <footer className="border-t border-white/10 py-10 text-center text-sm text-zinc-500">
        © 2026 INTERIOR
        STUDIO
      </footer>
    </main>
  );
}