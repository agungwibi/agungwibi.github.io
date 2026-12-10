// src/components/Footer.tsx
export function Footer() {
  return (
    <footer className="py-6 mt-8">
      <div className="container mx-auto text-center">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Agung Wibisono
        </p>
      </div>
    </footer>
  );
}
