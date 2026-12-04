export const animationCreate = () => {
  if (typeof window !== "undefined") {
    import("wowjs").then((module) => {
      const source = module as any;
      const Wow = source.WOW || source.default?.WOW || source.default;
      if (typeof Wow === 'function') new Wow({ live: false }).init();
    });
  }
};
