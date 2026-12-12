import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  imageUrl?: string;
};

export default function ProfileHeader({ name, bio, imageUrl }: Props) {
  return (
    <section className="flex flex-col items-center text-center">
      {imageUrl ? (
        <Image
          src={imageUrl}
          alt={`${name} 프로필 사진`}
          width={224}
          height={224}
          priority
          className="h-28 w-28 rounded-full object-cover ring-4 ring-white/80 shadow-[0_18px_40px_-12px_rgba(150,85,45,0.45)] sm:h-32 sm:w-32 dark:ring-white/10 dark:shadow-[0_18px_40px_-12px_rgba(0,0,0,0.7)]"
        />
      ) : (
        <div
          aria-hidden
          className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-amber-200 to-orange-300 text-4xl font-semibold text-white ring-4 ring-white/80 shadow-[0_18px_40px_-12px_rgba(150,85,45,0.45)] sm:h-32 sm:w-32 dark:ring-white/10"
        >
          {name.charAt(0)}
        </div>
      )}

      <h1 className="mt-6 text-[1.4rem] font-bold tracking-tight">{name}</h1>
      <p className="mt-2 max-w-xs text-[0.938rem] leading-relaxed text-stone-500 dark:text-stone-400">{bio}</p>
    </section>
  );
}
