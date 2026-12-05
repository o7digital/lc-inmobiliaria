export const animationCreate = () => {
  if (typeof window !== "undefined") {
    import("wowjs").then((module) => {
      const source = module as any;
      const Wow = source.WOW || source.default?.WOW || source.default;
      if (typeof Wow === 'function') new Wow({ live: false }).init();
    }).catch(() => {
      // Optional animations must never leave translated content hidden.
      document.querySelectorAll<HTMLElement>(".wow").forEach(element => {
        element.style.visibility = "visible";
        element.style.opacity = "1";
      });
    });
  }
};
