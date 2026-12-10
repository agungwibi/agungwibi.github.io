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
import { Download, ExternalLink, Github, Linkedin, Mail } from "lucide-react";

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
  "NFC (MIFARE, ISO 14443, ISO 15693)",
  "LoRaWAN / MQTT / BLE",
  "Schematic & PCB design (Altium)",
];

const softwareSkills = [
  "React",
  "TypeScript",
  "Node.js (Fastify)",
  "PostgreSQL / Redis / SQLite",
  "Shopify",
  "Python",
  "Android (Kotlin)",
  "iOS (Swift)",
];

type Project = {
  title: string;
  context: string;
  description: string;
  tags: string[];
  link?: { href: string; label: string };
};

const projects: Project[] = [
  {
    title: "NFCKey.com",
    context: "Latest project",
    description:
      "Online shop and web-to-print app for custom NFC keyfobs. Customers design their keyfob in the browser and order through a Shopify store. I built the whole stack.",
    tags: ["Full-stack", "Web-to-print", "Shopify", "NFC"],
    link: { href: "https://nfckey.com", label: "nfckey.com" },
  },
  {
    title: "LoRaWAN IoT Sensor Node",
    context: "Freelance, 2020–2023",
    description:
      "Firmware and hardware for a low-power wireless sensor node built on STM32, sending its readings over LoRaWAN.",
    tags: ["STM32", "LoRaWAN", "C", "Low power"],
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
      "Data capture box for cash registers and POS systems. As lead engineer I wrote the RTOS firmware in C for an ARM MCU paired with an FPGA, so data is captured deterministically.",
    tags: ["ARM MCU", "FPGA", "RTOS", "C"],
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
          Embedded Software Engineer · Johor, Malaysia
        </p>
        <p className="max-w-2xl text-lg md:text-xl text-muted-foreground mb-8">
          I have spent 14 years building firmware and hardware for real
          products: POS data capture, NFC devices, mobile printers and LoRaWAN
          sensors. I also build the web and mobile apps that go with them.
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-semibold mb-6">Embedded</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {embeddedSkills.map((skill) => (
                <SkillBadge key={skill}>{skill}</SkillBadge>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-semibold mb-6">Software</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {softwareSkills.map((skill) => (
                <SkillBadge key={skill}>{skill}</SkillBadge>
              ))}
            </div>
          </div>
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
                      {p.link.label}
                      <ExternalLink className="ml-1 h-4 w-4" />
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
