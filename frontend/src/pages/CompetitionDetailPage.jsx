import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import Navbar from "../components/Navbar";

import HeroSection from "../components/CompetitionDetail/HeroSection";
import TimelineSection from "../components/CompetitionDetail/TimelineSection";
import PrizeSection from "../components/CompetitionDetail/PrizeSection";
import RequirementSection from "../components/CompetitionDetail/RequirementSection";
import FAQSection from "../components/CompetitionDetail/FAQSection";
import RulesSection from "../components/CompetitionDetail/RulesSection";
import InfoCompetitionCard from "../components/CompetitionDetail/InfoCompetitionCard";

export default function CompetitionDetailPage() {

  const { id } = useParams();

  const [competition, setCompetition] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

    const fetchCompetition =
      async () => {

        try {

          const res = await fetch(
            `http://localhost:5000/api/competitions/${id}`
          );

          const data =
            await res.json();

          setCompetition(
            data.competition
          );

        } catch (error) {

          console.log(error);

        } finally {

          setLoading(false);
        }
      };

    fetchCompetition();

  }, [id]);

  if (loading) {

    return (
      <div className="p-10 text-center">
        Loading...
      </div>
    );
  }

  if (!competition) {

    return (
      <div className="p-10 text-center">
        Competition not found
      </div>
    );
  }

  return (
    <>
      <Navbar />

      <main className="bg-slate-50 min-h-screen py-6 sm:py-10">

        <div className="
          max-w-7xl mx-auto
          px-4 sm:px-6
          space-y-8
        ">

          {/* Hero */}
          <HeroSection
            image={competition.image}
            category={competition.category}
            title={competition.title}
            description={competition.description}
            deadline={new Date(competition.deadline).toLocaleDateString('en-GB')}
            prizePool={competition.prizePool}
            teamType={competition.teamType}
            organizerName={competition.organizerName}
            registrationFee={competition.registrationFee}
          />

          {/* Main Content */}
          <div className="
            grid grid-cols-1
            lg:grid-cols-3 gap-6
          ">

            {/* Left */}
            <div className="
              lg:col-span-2
              space-y-6
            ">

              <TimelineSection
                deadline={competition.deadline}
                startDate={competition.startDate}
                endDate={competition.endDate}
                announcementDate={competition.announcementDate}
              />

              <RequirementSection
                requirements={competition.requirements}
              />

              <PrizeSection
                prizePool={competition.prizePool}
                prizeDetails={competition.prizeDetails}
              />

              <RulesSection
                rules={competition.rules}
              />

            </div>

            {/* Right */}
            <div className="space-y-6">

              <InfoCompetitionCard
                organizerLogo={competition.organizerLogo}
                organizerName={competition.organizerName}
                organizerDescription={competition.organizerDescription}
                organizerWebsite={competition.organizerWebsite}
                organizerInstagram={competition.organizerInstagram}
                organizerEmail={competition.organizerEmail}
                organizerWhatsapp={competition.organizerWhatsapp}
              />

              <FAQSection
                faqs={competition.faqs}
              />

            </div>

          </div>
        </div>
      </main>
    </>
  );
}