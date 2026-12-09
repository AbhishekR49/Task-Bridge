import { createRoot } from "react-dom/client";
import { IconContext } from "./lib/icons.jsx";
import "@fontsource-variable/manrope/wght.css";
import "@fontsource-variable/geist/wght.css";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <IconContext.Provider value={{ weight: "regular", color: "currentColor" }}>
      <AuthProvider>
        <App />
      </AuthProvider>
    </IconContext.Provider>
  </BrowserRouter>
);
