import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="relative mx-auto flex min-h-dvh w-full max-w-md flex-col items-center px-6 pb-10 pt-24 sm:px-8 sm:pt-28">
      <div className="absolute right-5 top-5">
        <ThemeToggle />
      </div>

      <ProfileHeader name={profile.name} bio={profile.bio} imageUrl={profile.imageUrl} />

      <ul className="mt-12 flex w-full flex-col gap-4 sm:gap-5">
        {profile.links.map((link) => (
          <li key={link.id}>
            <LinkCard link={link} />
          </li>
        ))}
      </ul>

      <footer className="mt-auto pt-20 text-xs tracking-wide text-stone-400 dark:text-stone-500">
        🌳 링크나무
      </footer>
    </main>
  );
}
