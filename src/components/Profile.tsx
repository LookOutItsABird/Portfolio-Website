import { profile } from "@/content/profile";
import { asset } from "@/lib/asset";
import { SocialIcons } from "./SocialIcons";

export function Profile() {
  return (
    <section className="mb-18 grid items-start gap-5 md:grid-cols-[190px_1fr] md:gap-10">
      {profile.photo ? (
        <img
          src={asset(profile.photo)}
          alt={`Photo of ${profile.name}`}
          className="aspect-[190/175] w-40 object-cover md:w-[190px]"
        />
      ) : (
        <div className="flex aspect-[190/175] w-40 items-center justify-center bg-placeholder text-2xl md:w-[190px]">
          Face
        </div>
      )}
      <div>
        <h1 className="mb-2.5 text-[1.75rem] font-medium">{profile.name}</h1>
        <p className="max-w-[34rem]">{profile.bio}</p>
        <SocialIcons />
      </div>
    </section>
  );
}
