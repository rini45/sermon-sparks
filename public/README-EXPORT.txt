Sermon Spark — project export

This is the complete editable website project source. To run it locally, use the project root:

  pnpm install
  pnpm dev

To create a production build:

  pnpm build

The generated static website is written to dist/. Upload the contents of dist/ to a static hosting provider, or deploy the project using a Vite-compatible host with its build command and output directory configured as described above.

Why a site may not publish

This site is a React + Vite project, not a standalone HTML file. Common causes include uploading the source tree instead of the built dist/ output, using the wrong build command or output directory, or a hosting plan/account issue. Build command: pnpm build. Output directory: dist. Check the hosting provider's deployment log for the exact failure. This preview has no backend; its recording-link field only validates URL syntax in your browser.

Project map

.aif/manifest.json                 Builder metadata
DESIGN.md                          Design and product brief
README.md                          Project notes
check-bundle.mjs                   Bundle checking script
components.json                   UI component configuration
index.html                         Vite document shell
package.json                       Dependency and script manifest
pnpm-lock.yaml                     Locked dependency versions
plugins/bridge/                    Development preview bridge
public/favicon.svg                 Site favicon
public/robots.txt                  Crawler rules
src/App.tsx                        Route definitions
src/components/                    Brand, metadata, credits and UI primitives
src/data/photo-credits.json        Photo credit data
src/fonts.css                      Font imports
src/index.css                      Base layer and imports
src/lib/utils.ts                   Shared utilities
src/main.tsx                       Application mount
src/pages/Home.tsx                 Home page
src/pages/NotFound.tsx             Not-found route
src/theme.css                      Design tokens
src/vite-env.d.ts                  Vite TypeScript declarations

The project also contains the TypeScript and Vite configuration files required for development and publishing. Keep the lockfile and configuration alongside the source when transferring the project. No credentials or server-side services are included.
