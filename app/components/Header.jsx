import Image from "next/image";

const links = [
  { label: "Home", href: "https://thapar.edu/" },
  { label: "NPTEL", href: "https://nptel.ac.in/" },
  { label: "Library", href: "https://cl.thapar.edu/" },
  { label: "Shodh Ratna", href: "https://shodhratna.thapar.edu:8443/jspui/" },
];

export default function Header() {
  return (
    <header className="border-b-2 border-maroon bg-mist">
      <div className="wrap flex flex-col md:h-20 md:flex-row md:items-center md:justify-between">
        <a
          href="https://thapar.edu/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 self-start py-1 md:mt-0 md:self-auto"
        >
          <Image
            src="/thapar-logo.png"
            alt="Thapar Institute of Engineering and Technology"
            width={418}
            height={80}
            sizes="251px"
            className="h-10 w-auto md:h-12"
          />
        </a>
        <nav aria-label="Main">
          <ul className="-mx-2 flex justify-between text-sm font-medium uppercase sm:justify-start sm:gap-4 md:ml-0 md:gap-6 md:text-[15px]">
            {links.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 items-center whitespace-nowrap px-2 underline-offset-8 hover:text-maroon hover:underline"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
