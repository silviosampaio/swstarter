"use client";

import { ApiReferenceReact } from "@scalar/api-reference-react";
import "@scalar/api-reference-react/style.css";

export default function ApiDocsPage() {
  return (
    <div style={{ height: "100vh", width: "100vw" }}>
      <ApiReferenceReact
        configuration={
          {
            url: "/api/openapi",
            theme: "none",
            darkMode: false,
            layout: "modern",
            defaultOpenAllTags: true,
            showSidebar: true,
            hideModels: false,
            hideDownloadButton: false,
            authentication: {
              preferredSecurityScheme: "ApiKeyAuth",
              apiKey: {
                token: "dev-key-12345",
              },
            },
            defaultHeaders: {
              "X-API-Key": "dev-key-12345",
            },
          } as any
        }
      />
    </div>
  );
}
