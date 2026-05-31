import Navbar from "../components/Navbar";
import MyTeamSection from "../components/team/MyTeamSection";

function MyTeamPage() {

  return (

    <div className="min-h-screen bg-gray-50">

      {/* Navbar */}

      <Navbar />

      {/* Header */}

      <div className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white py-16">

        <div className="max-w-7xl mx-auto px-6">

          <h1 className="text-4xl font-bold">

            Team Saya

          </h1>

          <p className="mt-3 text-white/80 max-w-2xl">

            Kelola kolaborasi, anggota team, dan progress kompetisi yang sedang kamu ikuti bersama tim.

          </p>

        </div>

      </div>

      {/* Content */}

      <div className="max-w-7xl mx-auto px-6 py-10">

        <MyTeamSection />

      </div>

    </div>

  );

}

export default MyTeamPage;