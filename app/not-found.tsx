import { Shell, Action } from "./components/ResearchSite";
export default function NotFound() {
  return (
    <Shell>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">404 / PAGE NOT FOUND</p>
          <h1>Find your way back.</h1>
          <p className="intro">This page could not be found.</p>
          <Action href="/">Back to Obtriq</Action>
        </div>
      </section>
    </Shell>
  );
}
