// src/pages/About.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { motion } from "framer-motion";

const skills = [
  { name: "C / C++", level: 9 },
  { name: "RTOS (FreeRTOS / Zephyr)", level: 9 },
  { name: "NFC / RFID & access control", level: 9 },
  { name: "Embedded Linux", level: 8 },
  { name: "IoT (MQTT / LoRaWAN)", level: 8 },
  { name: "AI engineering (LLM agents, RAG, MCP)", level: 7 },
  { name: "TypeScript / Full-stack", level: 7 },
  { name: "Python", level: 7 },
  { name: "Schematic & PCB design", level: 7 },
  { name: "VHDL / FPGA", level: 6 },
  { name: "Kotlin / Swift", level: 5 },
];

const timeline = [
  {
    year: "2026 – Present",
    role: "Embedded, Full-Stack & AI Engineer",
    company: "Stone Devices Sdn Bhd, Johor, Malaysia",
    bullets: [
      "ePerso: scaling an NFC card personalization system to drive up to 72 FEIG readers in parallel (C++ service, web interface for operators).",
      "NFCKEY.com: full-stack e-commerce and web-to-print platform on Shopify, TypeScript and AWS (EC2, KMS).",
      "AI infrastructure on Claude and OpenAI: knowledge RAG, an orchestrator agent with sub-agents and MCP tools, automated pipelines and guardrails, with backend services and tools in Rust.",
    ],
  },
  {
    year: "2023 – 2025",
    role: "Embedded Engineer",
    company: "Stone Devices Sdn Bhd, Johor, Malaysia",
    bullets: [
      "NFC access control reader on an ARM + NFC SoC with a Wiegand interface.",
      "First version of ePerso, an NFC tester on Windows IoT (React, C++ WebSocket, SQLite).",
      "MES for smartcard manufacturing (React, Fastify, Redis, PostgreSQL) and NFC test apps for Android and iOS.",
    ],
  },
  {
    year: "2020 – 2023",
    role: "Embedded System Consultant (Freelance)",
    company: "Self-employed, Remote",
    bullets: [
      "LoRaWAN wireless sensor R&D with STM32, an external ADC and a Lattice FPGA.",
      "ESP32 and Embedded Linux IoT projects, and low-power Sigfox sensor hardware and firmware.",
      "EDC terminal with STM32, Wi-Fi, Bluetooth, TFT LCD and thermal printer.",
    ],
  },
  {
    year: "2017 – 2020",
    role: "Head of R&D / Senior Firmware Engineer",
    company: "PT Prasimax Inovasi Teknologi, Depok, Indonesia",
    bullets: [
      "Led the Mobile Smart Printer project (ARM MCU, NFC, SAM, Bluetooth, thermal printer).",
      "Took the Tapping Box into mass production; units shipped to Argentina.",
      "Mentored new firmware and hardware engineers.",
    ],
  },
  {
    year: "2015 – 2016",
    role: "R&D Firmware Engineer",
    company: "Kulim Smart Technologies Sdn Bhd, Johor, Malaysia",
    bullets: [
      "Electronics and firmware for a 3-inch Pipeline Inspection Gauge (C/C++, VHDL on FPGA and CPLD).",
    ],
  },
  {
    year: "2011 – 2015",
    role: "R&D Embedded System Engineer",
    company: "PT Prasimax Inovasi Teknologi, Depok, Indonesia",
    bullets: [
      "Lead engineer for the POS Tapping Box: RTOS firmware on an ARM MCU with an FPGA.",
      "Embedded application for a QR code and NFC point-of-interaction device.",
    ],
  },
];

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const ProficiencyScale = ({ level }: { level: number }) => (
  <div className="flex items-center gap-1">
    {Array.from({ length: 10 }).map((_, index) => (
      <div
        key={index}
        className={`h-2 w-full rounded-sm ${index < level ? "bg-primary" : "bg-muted"}`}
      />
    ))}
  </div>
);

export function About() {
  return (
    <main className="min-h-screen bg-background py-12 px-6 sm:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <section>
          <motion.div {...fadeIn}>
            <h2 className="text-3xl font-extrabold">About Me</h2>
          </motion.div>

          <motion.div {...fadeIn} transition={{ duration: 0.5, delay: 0.1 }}>
            <Card className="mt-6 p-6 shadow-sm">
              <CardContent className="p-0">
                <div className="text-sm text-foreground leading-relaxed space-y-4">
                  <p>
                    I'm <strong>Agung Wibisono</strong>, an engineer based in Johor,
                    Malaysia. I started programming at 12, writing{" "}
                    <strong>Pascal on Windows 3.1</strong>, and moved on to Visual
                    Basic, <strong>8051 assembly and C on microcontrollers</strong>,
                    and <strong>schematic and PCB design</strong>.
                  </p>

                  <p>
                    I have worked in <strong>embedded R&amp;D for over 14 years</strong>,
                    designing firmware and hardware for products that went into
                    production: POS data capture devices, mobile NFC printers, pipeline
                    inspection tools, LoRaWAN sensors and NFC access control readers.
                    My work covers bare-metal and RTOS firmware on ARM MCUs,{" "}
                    <strong>FPGA design in VHDL</strong>, <strong>Embedded Linux</strong>,
                    and NFC security with MIFARE DESFire, NTAG and Secure Access Modules.
                  </p>

                  <p>
                    Over time I moved up the stack. I build{" "}
                    <strong>full-stack web platforms</strong> in TypeScript, React and
                    Node.js, write backend services in <strong>Rust</strong>, deploy them on <strong>AWS</strong>, and write Android and
                    iOS apps when a device needs one. My current e-commerce work,
                    NFCKEY.com, runs on Shopify and AWS.
                  </p>

                  <p>
                    As an <strong>AI engineer</strong>, I set up and run my company's AI
                    infrastructure on the <strong>Anthropic Claude</strong> and{" "}
                    <strong>OpenAI</strong> platforms. That includes a{" "}
                    <strong>knowledge RAG system</strong> (embeddings and vector search),
                    an <strong>orchestrator agent</strong> that routes work to specialized
                    sub-agents and <strong>MCP tools</strong>, automated pipelines, and{" "}
                    <strong>guardrails</strong> with human review. The backend services and
                    tools behind this cloud AI infrastructure are written in{" "}
                    <strong>Rust</strong>. I choose models and tune
                    them for quality, latency and cost, and I use coding agents such as
                    Claude Code and Codex every day for design, coding, testing and
                    documentation.
                  </p>

                  <p>
                    What ties it together is that I can take a product from the circuit
                    board to the cloud and the AI layer on top, and I enjoy learning
                    whatever the next part of that path needs.
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h3 className="text-sm font-semibold">Recent Work</h3>
                    <ul className="mt-3 space-y-3 text-sm text-muted-foreground">
                      <li>
                        <strong>AI infrastructure</strong>: RAG, multi-agent orchestration,
                        MCP tools and guardrails on Claude and OpenAI, with Rust backend services.
                      </li>
                      <li>
                        <strong>NFCKEY.com</strong>: e-commerce and web-to-print platform
                        for custom NFC keyfobs (TypeScript, Shopify, AWS).
                      </li>
                      <li>
                        <strong>ePerso</strong>: NFC card personalization driving up to 72
                        FEIG readers in parallel.
                      </li>
                      <li>
                        <strong>Access control reader</strong>: ARM + NFC SoC with a
                        Wiegand interface.
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold">What I Bring</h3>
                    <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                      <li>Software design that takes the hardware into account.</li>
                      <li>Experience taking embedded products into mass production.</li>
                      <li>Real-time systems, signal processing and deterministic behavior.</li>
                      <li>Practical AI systems built for reliability, cost and safety.</li>
                    </ul>
                  </div>
                </div>

                <Separator className="my-6" />

                <h3 className="text-sm font-semibold">Experience</h3>
                <div className="mt-4 space-y-4">
                  {timeline.map((item) => (
                    <article key={item.year} className="flex gap-4 items-start">
                      <div className="w-28 shrink-0 text-xs text-muted-foreground">
                        {item.year}
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-semibold">{item.role}</div>
                        <div className="text-xs text-muted-foreground">{item.company}</div>
                        <ul className="mt-2 text-sm text-muted-foreground list-disc list-inside space-y-1">
                          {item.bullets.map((b) => (
                            <li key={b}>{b}</li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  ))}
                </div>

                <Separator className="my-6" />

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="text-sm text-muted-foreground">
                    Education: B.Eng. in Electrical Engineering (Control), University
                    of Indonesia
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" asChild>
                      <a href="https://github.com/agungwibi" target="_blank" rel="noreferrer">
                        GitHub
                      </a>
                    </Button>
                    <Button asChild>
                      <a href="/AGUNG_WIBISONO.pdf" download>
                        Download CV
                      </a>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div {...fadeIn} transition={{ duration: 0.5, delay: 0.2 }}>
            <Card className="mt-6 p-6">
              <CardHeader className="p-0">
                <CardTitle className="text-sm font-semibold">Core Skills</CardTitle>
              </CardHeader>
              <CardContent className="p-0 mt-4">
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                  {skills.map((skill) => (
                    <li key={skill.name}>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium text-foreground">
                          {skill.name}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {skill.level} / 10
                        </span>
                      </div>
                      <ProficiencyScale level={skill.level} />
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div {...fadeIn} transition={{ duration: 0.5, delay: 0.3 }}>
            <div className="mt-8 flex flex-wrap gap-4">
              <Card className="p-4 flex-1 min-w-[260px]">
                <CardHeader className="p-0">
                  <CardTitle className="text-sm">Contact</CardTitle>
                </CardHeader>
                <CardContent className="p-0 mt-3 text-sm text-foreground">
                  <div className="space-y-2">
                    <div><strong>Email:</strong> gungwibisono@gmail.com</div>
                    <div><strong>Phone:</strong> +60 19-446 8389</div>
                    <div><strong>Location:</strong> Johor, Malaysia</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="p-4 min-w-[260px]">
                <CardHeader className="p-0">
                  <CardTitle className="text-sm">Links</CardTitle>
                </CardHeader>
                <CardContent className="p-0 mt-3 text-sm text-foreground">
                  <ul className="space-y-2">
                    <li><a href="https://github.com/agungwibi" target="_blank" rel="noreferrer" className="underline">GitHub</a></li>
                    <li><a href="https://www.linkedin.com/in/agungwibi/" target="_blank" rel="noreferrer" className="underline">LinkedIn</a></li>
                    <li><a href="mailto:gungwibisono@gmail.com" className="underline">Email</a></li>
                    <li><a href="/AGUNG_WIBISONO.pdf" download className="underline">Download CV</a></li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </section>
      </div>
    </main>
  );
}
