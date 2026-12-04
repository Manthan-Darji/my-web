import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { AppShell, AppRoutes } from "./App";

// Server entry for build-time pre-rendering: renders the homepage to an
// HTML string so crawlers and answer engines can read the content from
// the first response, without waiting for client JavaScript.
export function render() {
  return renderToString(
    <AppShell>
      <StaticRouter location="/">
        <AppRoutes />
      </StaticRouter>
    </AppShell>
  );
}
