import Image from "next/image";
import Header from "./components/Header";
import Footer from "./components/Footer";

const EDUTUBE_URL = "https://edutube.thapar.edu/";
const CONFERENCES_URL = "https://portal.core.edu.au/conf-ranks/";

const resources = [
  {
    name: "NPTEL",
    href: "https://nptel.ac.in/",
    text: "Free video courses from the IITs and IISc.",
  },
  {
    name: "Library",
    href: "https://cl.thapar.edu/",
    text: (
      <>
        Nava Nalanda Central Library: books, <span className="whitespace-nowrap">e-journals</span>{" "}
        and catalogues.
      </>
    ),
  },
  {
    name: "Shodh Ratna",
    href: "https://shodhratna.thapar.edu:8443/jspui/",
    text: "Thapar's research archive: journal articles, conference papers, project reports and patents.",
  },
];

const team = [
  { name: "Prof. Neeraj Kumar", role: "Dean, DCT", photo: "/neeraj.jpg" },
  { name: "Dr. Hemdutt Joshi", role: "Associate Dean, DCT", photo: "/hemdutt.jpg" },
  { name: "Dr. Rohit Kumar Singla", role: "Associate Dean, DCT", photo: "/rohit.jpg" },
  { name: "Shri Ram", role: "Librarian", photo: "/shri_ram.jpg" },
  { name: "Aahil Khan", role: "Team Member", photo: "/aahil.jpeg" },
  { name: "Devansh Sharma", role: "Operations Manager", photo: "/devansh.jpeg" },
];

function Hero() {
  return (
    <section className="relative bg-maroon lg:bg-transparent">
      <div className="relative h-[200px] sm:h-72 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[50%] xl:w-[56%]">
        <Image
          src="/mHostel.jpg"
          alt="Red buildings beside the running track on the Thapar campus"
          fill
          priority
          sizes="(min-width: 1024px) 56vw, 100vw"
          className="object-cover object-[70%_40%]"
        />
      </div>
      <div className="slant-right absolute inset-y-0 left-0 hidden w-[60%] bg-maroon lg:block xl:w-[54%]" />
      <div className="wrap relative py-7 text-white sm:py-10 lg:flex lg:min-h-[460px] lg:items-center">
        <div className="lg:max-w-[460px] xl:max-w-[540px]">
          <h1 className="text-[28px] font-bold leading-tight sm:text-4xl sm:leading-tight xl:text-[44px] xl:leading-tight">
            Thapar Digital Content Management System
          </h1>
          <p className="mt-4 max-w-[30rem] leading-relaxed sm:text-lg">
            Recorded lectures from Thapar faculty, organised by course. Watch at your own pace and
            pick up where you left off.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:gap-4 lg:mt-8 lg:gap-3 xl:gap-4">
            <a
              href={EDUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[52px] items-center justify-center whitespace-nowrap rounded bg-white px-7 text-lg font-bold text-maroon hover:bg-mist focus-visible:outline-white lg:px-5 xl:px-7"
            >
              Explore Thapar EduTube
            </a>
            <a
              href={CONFERENCES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[52px] items-center justify-center whitespace-nowrap rounded border border-white px-6 font-medium text-white hover:bg-maroon-dark focus-visible:outline-white lg:px-5 xl:px-6"
            >
              Explore Conferences
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Resources() {
  return (
    <section aria-labelledby="resources" className="wrap py-12 lg:py-16">
      <div className="grid gap-8 md:grid-cols-2 md:items-center lg:gap-14">
        <Image
          src="/change.jpg"
          alt="Reading desks and bookshelves inside the library"
          width={589}
          height={390}
          sizes="(min-width: 1168px) 560px, (min-width: 768px) 50vw, 100vw"
          className="h-auto w-full max-w-[560px] rounded"
        />
        <div>
          <h2 id="resources" className="section-heading">
            Other learning resources
          </h2>
          <ul className="mt-4 divide-y divide-gray-300">
            {resources.map(({ name, href, text }) => (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-6 py-4"
                >
                  <span>
                    <span className="block text-lg font-bold text-maroon underline-offset-4 group-hover:underline">
                      {name}
                    </span>
                    <span className="mt-1 block leading-relaxed">{text}</span>
                  </span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-5 w-5 shrink-0 fill-none stroke-maroon stroke-2"
                  >
                    <path d="M4 12h15M13 6l6 6-6 6" />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Team() {
  return (
    <section aria-labelledby="team" className="bg-[#f4f4f4] py-12 lg:py-16">
      <div className="wrap">
        <h2 id="team" className="section-heading">
          Our team
        </h2>
        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-6">
          {team.map(({ name, role, photo }) => (
            <li key={name}>
              <div className="relative aspect-[4/5] overflow-hidden rounded bg-mist">
                <Image
                  src={photo}
                  alt={`Portrait of ${name}`}
                  fill
                  sizes="(min-width: 1024px) 180px, (min-width: 640px) 33vw, 50vw"
                  className="object-cover"
                />
              </div>
              <h3 className="mt-3 font-bold leading-snug">{name}</h3>
              <p className="mt-0.5 text-sm">{role}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Resources />
        <Team />
      </main>
      <Footer />
    </>
  );
}
