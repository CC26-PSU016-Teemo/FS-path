import { useState, useEffect } from "react";

import Navbar from "../components/Navbar";
import ProfileHeader from "../components/profile/ProfileHeader";
import StatsSection from "../components/profile/StatsSection";
import ProfileTabs from "../components/profile/ProfileTabs";
import BioCard from "../components/profile/BioCard";
import SkillsSection from "../components/profile/SkillsSection";
import ExperienceSection from "../components/profile/ExperienceSection";
import NetworkCard from "../components/profile/NetworkCard";
import InfoCard from "../components/profile/InfoCard";
import RecentCompetitions from "../components/profile/RecentCompetitions";
import CertificatesSection from "../components/Profile/CertificatesSection";
import AchievementsSection from "../components/Profile/AchievementsSection";
import PostList from "../components/PostList";

export default function ProfilePage() {

  // const { id } = useParams();

  const [activeTab, setActiveTab] = useState("tentang");
  const [skills, setSkills] = useState([]);
  const [bio, setBio] = useState("");
  const [role, setRole] = useState("");
  const [location, setLocation] = useState("");

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // =========================
  // Get User
  // =========================
useEffect(() => {

  const fetchUser = async () => {

    try {

      const token =
        localStorage.getItem(
          "token"
        );

      if (!token) return;

      const response =
        await fetch(
          "http://localhost:5000/api/auth/me",
          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );

      const data =
        await response.json();

      const user =
        data.user;

      setSkills(user.skills || []);
      setBio(user.bio || "");
      setRole(user.role || "");
      setLocation(user.location || "");

    } catch (error) {

      console.log(error);

    }

  };

  fetchUser();

}, []);


// =========================
// Get User Feeds
// =========================

useEffect(() => {

  const fetchFeeds = async () => {

    try {

      const token =
        localStorage.getItem(
          "token"
        );

      if (!token) return;

      const response =
        await fetch(
          "http://localhost:5000/api/feed/me",
          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );

      const data =
        await response.json();

      setPosts(
        data.feeds || []
      );

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }

  };

  fetchFeeds();

}, []);

  return (

    <div className="bg-gray-50 min-h-screen pb-10">

      <Navbar />

      <ProfileHeader
        role={role}
        location={location}
        setRole={setRole}
        setLocation={setLocation}
      />

      {/* <StatsSection /> */}

      <ProfileTabs onChange={setActiveTab} />

      <div className="max-w-5xl mx-auto mt-6 px-4 grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* LEFT */}
        <div className="md:col-span-2 space-y-6">

          {activeTab === "tentang" && (
            <>
              <BioCard bio={bio} setBio={setBio} />

              <SkillsSection
                skills={skills}
                setSkills={setSkills}
              />

              <ExperienceSection />

              <PostList
                posts={posts}
                loading={loading}
              />
            </>
          )}

          {activeTab === "sertifikat" && <CertificatesSection />}
          {activeTab === "pencapaian" && <AchievementsSection />}

        </div>

        {/* RIGHT */}
        <aside className="space-y-6">
          <NetworkCard />
          <InfoCard />
          <RecentCompetitions />
        </aside>

      </div>

    </div>

  );

}