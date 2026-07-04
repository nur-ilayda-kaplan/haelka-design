import { site } from "@/data/site";

export default function Hero() {
  return (
    <div
      className="h-full w-full bg-cover bg-center"
      style={{ backgroundImage: `url('${site.assets.hero.main}')` }}
    />
  );
}
