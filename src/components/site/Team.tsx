import Image from "next/image";
import type { Person } from "@/data/team";

/** A square photo with the cut corner, whatever shape the file is. */
export function Portrait({ person, sizes }: { person: Person; sizes: string }) {
  return (
    <div className="cut relative aspect-square w-full">
      <Image
        src={person.photo.src}
        alt={person.photo.alt}
        fill
        sizes={sizes}
        className="object-cover object-top"
      />
    </div>
  );
}

/** One person sits beside their photo. Two or more line up in a grid. */
export function Team({ people }: { people: Person[] }) {
  return (
    <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
      {people.map((person) => (
        <li
          key={person.name}
          className="group only:col-span-full only:grid only:items-center only:gap-x-16 only:md:grid-cols-[minmax(0,26rem)_1fr]"
        >
          <Portrait person={person} sizes="(min-width: 640px) 26rem, 100vw" />
          <div className="mt-6 group-only:md:mt-0">
            <h3 className="text-3xl group-only:md:text-5xl">{person.name}</h3>
            <p className="mt-2 text-lg">
              {person.role}
              {person.alias && `, known online as ${person.alias}`}
            </p>
            <p className="mt-3 max-w-[50ch] text-lg text-muted-foreground">
              {person.bio}
            </p>
            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
              {person.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="underline underline-offset-4 hover:text-primary"
                  >
                    {link.label}
                    <span className="sr-only"> ({person.name})</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ul>
  );
}
