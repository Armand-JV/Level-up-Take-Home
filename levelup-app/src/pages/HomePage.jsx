import { Link } from "react-router";
import { paths } from "../routes/paths.js";

/** Landing page. Design: levelup-designs/{desktop,mobile}/landing_home_page.png */
function HomePage() {
  return (
    <main className="flex flex-1 flex-col justify-center gap-8 bg-space px-6 py-16 md:px-16">
      <h1 className="text-5xl md:text-8xl font-face"><img src="assets/logos/time-to-level-up.webp" alt="TimeToLevelText" /></h1>

      <Link
        to={paths.graduates}
        
        className=" text-[clamp(1.25rem,4vw,2.5rem)] text-pixel w-fit rounded-full bg-rocket-red px-8 py-3 text-2xl text-orbit-green">
        View graduates <img className="inline max-w-[50px]" src="/assets/icons/rocket_white.webp" alt="White-Rocket" />
      </Link>

      {/* TODO: Recreate the landing page design. */}
            <header className="absolute top-12 left-1/2 z-20 -translate-x-1/2">
        <img
          src="/assets/logos/softserve-logo.webp"
          alt="SoftServe"
          className="w-52"
        />
      </header>

    </main>
  );
}

export default HomePage;
