import { Container } from "./Container";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <Container className="py-6">
        <p className="text-sm text-muted">
          Built with care by Rifai.
        </p>
      </Container>
    </footer>
  );
}
