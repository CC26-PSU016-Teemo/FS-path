// import './App.css'
import '../styles/index.css'
import '../styles/admin.css'

import { Route, Routes } from 'react-router-dom'

import { useAuth } from '../context/UseAuth'

import LandingPage from './LandingPage'
import NotFoundPage from './NotFoundPage'
import LoginPage from './LoginPage'
import DashboardPage from './DashboardPage'
import FeedPage from './FeedPage'
import CompetitionPage from './CompetitionPage'
import ProfilePage from './Profile'
import CreateTeamPage from './CreateTeamPage'
import CompetitionDetailPage from './CompetitionDetailPage';
import SignUpForm from '../components/SignUp/SignUpForm'
import CreateCompetitionPage from './CreateCompetitionPage'
import AdminDashboard from './AdminDashboard';
import MyCompetitionsPage from './MyCompetitionsPage'
import CompetitionTeamsPage from './CompetitionTeamsPage'

import ProtectedRoute from '../ProtectedRoute'
import AdminProtectedRoute from '../AdminProtectedRoute'
import OnboardingPage from '../components/SignUp/OnboardingPage'
import MyTeamPage from './MyTeam'
import TeamRoomPage from './TeamRoomPage'


// import ScrollTop from '../ScrollTop'

function App() {
  // const [count, setCount] = useState(0)
  const { loading } = useAuth();
  // const { loading } = useAuth();

  if (loading) {

    return (
      <div>
        Loading...
      </div>
    );

  }


  return (
    <Routes>
      <Route path='/'
        element={
          <LandingPage />} />
      <Route path='/login' element={<LoginPage />} />
      <Route path='/admin' element={
        <AdminProtectedRoute>
          <AdminDashboard />
        </AdminProtectedRoute>
      } />
      <Route path='/dashboard' element={
        <ProtectedRoute>
          <DashboardPage />
        </ProtectedRoute>
      } />
      <Route path='/feed' element={
        <ProtectedRoute>
          <FeedPage />
        </ProtectedRoute>
      } />
      <Route path='/competitions' element={
        <ProtectedRoute>
          <CompetitionPage />
        </ProtectedRoute>
      } />
      <Route path='/profile' element={
        <ProtectedRoute>
          <ProfilePage />
        </ProtectedRoute>
      } />
      <Route path='/team/:id' element={
        <ProtectedRoute>
          <CreateTeamPage />
        </ProtectedRoute>
      } />
      <Route path='/competitions/:id' element={
        <ProtectedRoute>
          <CompetitionDetailPage />
        </ProtectedRoute>
      } />
      <Route path='/signup' element={<SignUpForm />} />
      <Route path='/onboarding' element={
        <ProtectedRoute>
          <OnboardingPage />
        </ProtectedRoute>
      } />
      <Route path='/create-competition' element={
        <ProtectedRoute>
          <CreateCompetitionPage />
        </ProtectedRoute>}
      />
      <Route path='/my-team' element={
        <ProtectedRoute>
          <MyTeamPage />
        </ProtectedRoute>}
      />
      <Route path='/my-competitions' element={
        <ProtectedRoute>
          <MyCompetitionsPage />
        </ProtectedRoute>}
      />
      <Route path='/my-competitions/:id/teams' element={
        <ProtectedRoute>
          <CompetitionTeamsPage />
        </ProtectedRoute>}
      />
      <Route path='/team-room/:id' element={
        <ProtectedRoute>
          <TeamRoomPage />
        </ProtectedRoute>}
      />
      <Route path='/*' element={<NotFoundPage />} />
    </Routes>
  )
}

export default App;