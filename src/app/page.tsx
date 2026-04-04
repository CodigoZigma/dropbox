import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <main className="">
      <div className="flex flex-col lg:flex-row items-center bg-[#1E1919] dark:bg-slate-800">
        <div className="p-10 flex flex-col bg-[#2B2929] dark:bg-slate-800 text-white space-y-5">
          <h1 className="text-5xl font-bold">
            Bienvenido a Dropbox
            <br />
            Guardando todas tus necesidades en un solo lugar.
          </h1>
          <p className="pb-20">
            Mejora tu almacenamiento temporal. Lorem ipsum dolor sit amet,
            consectetur adipiscing elit. Praesent dictum tristique turpis at
            scelerisque. Maecenas efficitur est vitae tortor hendrerit placerat.
            Praesent eu elit dolor.
          </p>
          <Link
            href="/dashboard"
            className="flex cursor-pointer bg-blue-500 p-5 w-fit"
          >
            Intentalo gratis
            <ArrowRight className="ml-10" />
          </Link>
        </div>
        <div>
          <video autoPlay loop className="rounded-lg">
            <source
              src="https://aem.dropbox.com/cms/content/dam/dropbox/warp/en-us/overview/lp-header-graphite200-1920x1080.mp4"
              type="video/mp4"
            />
            Tu navegador no soporta la etiqueta de video.
          </video>
        </div>
      </div>
      <p className="text-center font-bold text-xl pt-5">Disclaimer</p>
      <p className="text-center font-light p-2">
        Este video esta hecho solo para propósitos educativos.
      </p>
    </main>
  );
}
