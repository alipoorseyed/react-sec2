import { portfolioData } from "../data/portfolio-data";

export default function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <p className="text-small text-muted">{portfolioData.footer.text}</p>
    </footer>
  );
}
