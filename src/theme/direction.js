import createCache from "@emotion/cache";
import rtlPlugin from "stylis-plugin-rtl";

const cachRtl = createCache({
  key: "muirtl",
  stylisPlugins: [rtlPlugin],
});

export default cachRtl;
