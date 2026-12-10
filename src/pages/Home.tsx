// src/pages/Home.tsx
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Download, ExternalLink, Github, Linkedin, Mail, Youtube } from "lucide-react";

const SkillBadge = ({ children }: { children: React.ReactNode }) => (
  <Badge variant="secondary" className="text-md">
    {children}
  </Badge>
);

const embeddedSkills = [
  "C/C++",
  "FreeRTOS / Zephyr",
  "Bare-metal",
  "STM32 / ARM Cortex-M",
  "FPGA & CPLD (VHDL)",
  "NFC (MIFARE, DESFire, NTAG)",
  "Access control (Wiegand)",
  "LoRaWAN / MQTT / BLE",
  "Schematic & PCB design (Altium)",
];

const aiSkills = [
  "Anthropic Claude (API, Agent SDK, MCP)",
  "OpenAI (API, Codex)",
  "RAG (embeddings, vector search)",
  "Orchestrator & multi-agent systems",
  "AI pipelines & automation",
  "Guardrails & evaluation",
  "Context engineering",
  "Claude Code / Codex",
];

const softwareSkills = [
  "React",
  "TypeScript",
  "Rust (backend & tooling)",
  "Node.js (Fastify)",
  "PostgreSQL / Redis / SQLite",
  "Shopify",
  "AWS (EC2, KMS)",
  "Python",
  "Android (Kotlin)",
  "iOS (Swift)",
];

type Project = {
  title: string;
  context: string;
  description: string;
  tags: string[];
  link?: { href: string; label: string; video?: boolean };
};

const projects: Project[] = [
  {
    title: "AI Infrastructure",
    context: "Stone Devices, 2026–present",
    description:
      "Company AI system on the Anthropic Claude and OpenAI platforms: a knowledge RAG system, an orchestrator agent that routes tasks to specialized sub-agents and MCP tools, automated pipelines, and guardrails with human-in-the-loop review. Backend services and tools are written in Rust. LLM coding agents handle design, coding, testing and documentation as a software factory.",
    tags: ["Claude", "OpenAI", "Rust", "RAG", "MCP", "Multi-agent"],
  },
  {
    title: "NFCKEY.com",
    context: "Stone Devices, 2026–present",
    description:
      "Full-stack e-commerce and web-to-print platform for custom NFC keyfobs. Customers design their keyfob in the browser and order through Shopify. Built in TypeScript and deployed on AWS EC2, with AWS KMS for key management.",
    tags: ["TypeScript", "Shopify", "AWS", "Web-to-print"],
    link: { href: "https://www.nfckey.com", label: "nfckey.com" },
  },
  {
    title: "ePerso NFC Personalization",
    context: "Stone Devices, 2023–present",
    description:
      "Started as an NFC tester with a single FEIG reader and grew into an on-premise card personalization system. A multi-threaded C++ service drives up to 72 FEIG readers in parallel for MIFARE/NTAG encoding, with a web interface for operators.",
    tags: ["C++", "FEIG", "MIFARE / NTAG", "React"],
  },
  {
    title: "Access Control Reader",
    context: "Stone Devices, 2023–2025",
    description:
      "Compact NFC access control reader built on an SoC (ARM + NFC), supporting MIFARE Classic, Ultralight, DESFire and NTAG credentials, with a Wiegand interface to access control panels.",
    tags: ["ARM SoC", "NFC", "DESFire", "Wiegand"],
    link: { href: "https://www.stonedevices.com", label: "stonedevices.com" },
  },
  {
    title: "LoRaWAN IoT Sensor Node",
    context: "Freelance, 2020–2023",
    description:
      "Firmware and hardware for a low-power wireless sensor node built on STM32, sending its readings over LoRaWAN.",
    tags: ["STM32", "LoRaWAN", "C", "Low power"],
  },
  {
    title: "Smart Office IoT System",
    context: "Freelance, 2020–2023",
    description:
      "IoT system for a smart office, built on ESP32 wireless SoCs and Embedded Linux. I managed the project and developed the system.",
    tags: ["ESP32", "Wireless SoC", "Embedded Linux", "IoT"],
  },
  {
    title: "Bluetooth NFC Mobile Printer",
    context: "PT Prasimax, 2017–2020",
    description:
      "Handheld thermal printer with Bluetooth Classic, an NFC controller and a Secure Access Module for secure card operations. I led the project from development to product.",
    tags: ["ARM MCU", "NFC", "Bluetooth", "Thermal printer"],
  },
  {
    title: "Receipt Printer Tapping Box",
    context: "PT Prasimax, 2017–2020",
    description:
      "Inline device that sits between a POS terminal and its receipt printer and captures the receipt data sent to the printer. Taken into mass production and shipped to Argentina.",
    tags: ["Embedded C", "ARM MCU", "Mass production"],
  },
  {
    title: "3-inch Pipeline Inspection Gauge",
    context: "Kulim Smart Technologies, 2015–2016",
    description:
      "Electronics and embedded software for a 3-inch PIG, a tool that travels inside pipelines for non-destructive testing. Firmware in C/C++, logic in VHDL on an FPGA and a CPLD.",
    tags: ["FPGA & CPLD", "VHDL", "C/C++", "NDT"],
  },
  {
    title: "QR Code & NFC POI Device",
    context: "PT Prasimax, 2011–2015",
    description:
      "Point-of-interaction device with a capacitive TFT touchscreen that generates QR codes on the device and reads NFC cards.",
    tags: ["Embedded C", "TFT touchscreen", "QR code", "NFC"],
  },
  {
    title: "POS Tapping Box",
    context: "PT Prasimax, 2011–2015",
    description:
      "Patented device that taps the USB 2.0 link between a POS terminal and its receipt printer to capture transaction data. As lead engineer I wrote the RTOS firmware in C for an ARM MCU paired with an FPGA, so data is captured deterministically.",
    tags: ["ARM MCU", "FPGA", "RTOS", "USB 2.0"],
    link: { href: "https://www.youtube.com/watch?v=JsOOwmaLnSo", label: "Watch the demo", video: true },
  },
];

export function Home() {
  return (
    <div className="w-full">
      <section className="container mx-auto flex flex-col items-center justify-center text-center py-24 md:py-32">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-3">
          Agung Wibisono
        </h1>
        <p className="text-xl md:text-2xl font-medium mb-6">
          Embedded, Full-Stack & AI Engineer · Johor, Malaysia
        </p>
        <p className="max-w-2xl text-lg md:text-xl text-muted-foreground mb-8">
          I have spent 14 years building firmware and hardware for real
          products: POS data capture, NFC readers, mobile printers and LoRaWAN
          sensors. Today I also build the web platforms that go with them and
          the AI systems, with Rust backends, that help a small team ship faster.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button size="lg" asChild>
            <a href="#projects">Projects</a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a
              href="https://github.com/agungwibi"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="mr-2 h-5 w-5" />
              GitHub
            </a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a
              href="https://www.linkedin.com/in/agungwibi/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin className="mr-2 h-5 w-5" />
              LinkedIn
            </a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href="/AGUNG_WIBISONO.pdf" download>
              <Download className="mr-2 h-5 w-5" />
              Download CV
            </a>
          </Button>
        </div>
      </section>

      <section className="container mx-auto py-16 md:py-24 text-center">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-12">
          Skills
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {[
            { title: "Embedded", items: embeddedSkills },
            { title: "AI Engineering", items: aiSkills },
            { title: "Software & Cloud", items: softwareSkills },
          ].map((group) => (
            <div key={group.title}>
              <h3 className="text-2xl font-semibold mb-6">{group.title}</h3>
              <div className="flex flex-wrap justify-center gap-3">
                {group.items.map((skill) => (
                  <SkillBadge key={skill}>{skill}</SkillBadge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="bg-muted py-16 md:py-24">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Projects
          </h2>
          <p className="max-w-2xl text-lg text-muted-foreground mb-12 mx-auto">
            Selected work from 2011 to today.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
            {projects.map((p) => (
              <Card key={p.title} className="flex flex-col">
                <CardHeader>
                  <CardTitle>{p.title}</CardTitle>
                  <CardDescription>{p.context}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1 space-y-3">
                  <p>{p.description}</p>
                  {p.link && (
                    <a
                      href={p.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-sm font-medium underline underline-offset-4"
                    >
                      {p.link.video && <Youtube className="mr-1 h-4 w-4" />}
                      {p.link.label}
                      {!p.link.video && <ExternalLink className="ml-1 h-4 w-4" />}
                    </a>
                  )}
                </CardContent>
                <CardFooter className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <Badge key={t}>{t}</Badge>
                  ))}
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto py-24 md:py-32 text-center">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
          Contact
        </h2>
        <p className="max-w-xl text-lg text-muted-foreground mb-8 mx-auto">
          Email is the best way to reach me.
        </p>
        <Button size="lg" asChild>
          <a href="mailto:gungwibisono@gmail.com">
            <Mail className="mr-2 h-5 w-5" />
            gungwibisono@gmail.com
          </a>
        </Button>
      </section>
    </div>
  );
}
