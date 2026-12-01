import type { JSX } from "@solidjs/web";
import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
} from "@tanstack/solid-router";

export const Route = createRootRoute({
  shellComponent: (props: { children?: JSX.Element }) => (
    <html>
      <head>
        <HeadContent />
      </head>
      <body>
        {props.children}
        <Scripts />
      </body>
    </html>
  ),
  component: Outlet,
});
