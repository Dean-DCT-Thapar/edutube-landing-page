import Image from "next/image";

const links = [
  { label: "Academics", href: "https://www.thapar.edu/academics" },
  { label: "About", href: "https://thapar.edu/aboutus" },
  { label: "Instagram", href: "https://www.instagram.com/tietofficial" },
  { label: "Official website", href: "https://thapar.edu/" },
  { label: "Contact us", href: "https://www.thapar.edu/pages/contactus" },
];

export default function Footer() {
  return (
    <footer className="border-t-2 border-maroon bg-mist">
      <div className="wrap flex flex-col gap-5 py-8 lg:flex-row lg:items-center lg:justify-between">
        <Image
          src="/thapar-logo.png"
          alt="Thapar Institute of Engineering and Technology"
          width={418}
          height={80}
          sizes="251px"
          className="h-10 w-auto self-start md:h-12"
        />
        <nav aria-label="Footer">
          <ul className="-mx-2 grid grid-cols-2 text-[15px] sm:flex sm:flex-wrap sm:gap-x-4">
            {links.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 items-center px-2 underline-offset-4 hover:text-maroon hover:underline"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
