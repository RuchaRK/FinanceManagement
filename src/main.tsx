import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router";
import { route } from "./route.tsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Provider } from "react-redux";
import { store } from "./lib/store.ts";

const queryClient = new QueryClient();

// Start the mock API first (development only), so no request is missed.
async function startMockApi() {
  if (!import.meta.env.DEV) return;
  const { worker } = await import("./mocks/browser.ts");
  await worker.start();
}

startMockApi().then(() => {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <Provider store={store}>
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={route} />
        </QueryClientProvider>
      </Provider>
    </StrictMode>,
  );
});
