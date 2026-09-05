import { profile } from "@/data/profile";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-brand-700 bg-brand-800 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 text-center text-xs text-brand-400 sm:flex-row sm:text-left">
        <p>{profile.location}</p>
        <p>
          © {year} {profile.name}
        </p>
      </div>
    </footer>
  );
}
