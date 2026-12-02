import { PortfolioLink as Link } from "@/components/PortfolioNavigation";

export default function NotFound() {
  return (
    <main className="wrapper section" id="main-content" tabIndex={-1}>
      <div className="page-heading">
        <h1>Page not found</h1>
        <p>The page may have moved. Browse the work to see the current projects.</p>
        <Link href="/#work" className="button button-primary">View work</Link>
      </div>
    </main>
  );
}
