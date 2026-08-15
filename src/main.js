import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";

(function (location) {
  if (location.search[1] === "/") {
    const decoded = location.search
      .slice(1)
      .split("&")
      .map((segment) => segment.replace(/~and~/g, "&"))
      .join("?");

    window.history.replaceState(
      null,
      null,
      location.pathname.slice(0, -1) + decoded + location.hash
    );
  }
})(window.location);

createApp(App).use(router).mount("#app");
