import { XRayInteractive } from './XRayInteractive';

export function XRaySection() {
  return (
    <section
      id="xray"
      className="relative border-t border-white/[0.07] py-16 sm:py-24"
    >
      <XRayInteractive filterId="ys-liquid-refract-classic" pillLayoutId="xray-tab-pill-classic" />
    </section>
  );
}
