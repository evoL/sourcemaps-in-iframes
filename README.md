# Example of source maps used in iframes

To run this example correctly, you need two HTTP servers:

* one listening on port **8080** that serves **only `outer.html`**.
* one listening on port **8081** that serves `inner.html` and the `dist/` and `src/` subdirectories.

I've provided a Caddyfile for use with the [Caddy server](https://caddyserver.com/) for ease of use.

## Quick start

1. Run `caddy run` in this directory.
2. Navigate to `http://localhost:8080`.