import { continueRender, delayRender, staticFile } from "remotion";

export const FONT_FAMILY = "BeVietnamPro";

let fontsLoaded = false;

export const loadBeVietnamPro = (): void => {
  if (fontsLoaded || typeof document === "undefined") {
    return;
  }
  fontsLoaded = true;
  const handle = delayRender("Loading BeVietnamPro fonts");

  const faces = [
    new FontFace(
      FONT_FAMILY,
      `url(${staticFile("assets/fonts/BeVietnamPro-Medium.ttf")}) format("truetype")`,
      { weight: "500", style: "normal" }
    ),
    new FontFace(
      FONT_FAMILY,
      `url(${staticFile("assets/fonts/BeVietnamPro-Bold.ttf")}) format("truetype")`,
      { weight: "700", style: "normal" }
    ),
    new FontFace(
      FONT_FAMILY,
      `url(${staticFile("assets/fonts/BeVietnamPro-ExtraBold.ttf")}) format("truetype")`,
      { weight: "800", style: "normal" }
    ),
  ];

  Promise.all(faces.map((f) => f.load()))
    .then((loaded) => {
      loaded.forEach((f) => document.fonts.add(f));
      continueRender(handle);
    })
    .catch((err) => {
      console.error("Failed to load BeVietnamPro fonts:", err);
      continueRender(handle);
    });
};
