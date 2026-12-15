import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Link, Route, Routes, useParams } from "react-router-dom";
import { releases } from "./releases.js";
import "./styles.css";

function ReleaseIndex() {
  return <>
    <div className="intro"><h1>Release notes</h1><p>What’s new in the workspace.</p></div>
    <ul className="release-list">
      {releases.map((release) => (
        <li key={release.slug}>
          <Link to={"/releases/" + release.slug}>
            <span className="version">v{release.version}</span>
            <div><h2>{release.title}</h2><p>{release.summary}</p></div>
            <span className="date">{release.date} <span aria-hidden="true">↗</span></span>
          </Link>
        </li>
      ))}
    </ul>
  </>;
}

function ReleaseDetail() {
  const { slug } = useParams();
  const release = releases.find((item) => item.slug === slug);
  if (!release) return <MissingPage />;
  return <article className="detail">
    <Link className="back" to="/">← All releases</Link>
    <div className="intro">
      <div className="meta"><span className="version">v{release.version}</span><span className="channel">{release.channel}</span><span>{release.date}</span></div>
      <h1>{release.title}</h1>
      <p>{release.summary}</p>
    </div>
    <section className="changes"><h2>What changed</h2><ul>{release.changes.map((change) => <li key={change}>{change}</li>)}</ul></section>
  </article>;
}

function MissingPage() {
  return <div className="intro"><h1>Release not found</h1><Link to="/">See all releases</Link></div>;
}

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <header><div className="shell header"><Link to="/"><span aria-hidden="true">▰</span> Release Desk</Link><Link to="/">All releases</Link></div></header>
    <main className="shell"><Routes><Route path="/" element={<ReleaseIndex />} /><Route path="/releases/:slug" element={<ReleaseDetail />} /><Route path="*" element={<MissingPage />} /></Routes></main>
  </BrowserRouter>
);
