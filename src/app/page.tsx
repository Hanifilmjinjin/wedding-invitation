import IntroAnimation from "@/components/IntroAnimation";
import TitleCard from "@/components/TitleCard";
import CastingSection from "@/components/CastingSection";
import VideoSection from "@/components/VideoSection";
import InvitationSection from "@/components/InvitationSection";
import WhenWhereSection from "@/components/WhenWhereSection";
import RSVPSection from "@/components/RSVPSection";
import GallerySection from "@/components/GallerySection";
import GuestBookSection from "@/components/GuestBookSection";
import DirectionsSection from "@/components/DirectionsSection";
import AccountSection from "@/components/AccountSection";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#f2f8ed]">
      <IntroAnimation />
      <TitleCard />
      <CastingSection />
      <VideoSection />
      <InvitationSection />
      <WhenWhereSection />
      <RSVPSection />
      <GallerySection />
      <GuestBookSection />
      <DirectionsSection />
      <AccountSection />
      <footer className="bg-[#f2f8ed] py-10 text-center">
        <p className="font-serif text-xs italic text-[#8a8a7a]">
          Thank you for celebrating with us
        </p>
      </footer>
    </main>
  );
}
