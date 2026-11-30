import { Route, RouterProvider, createBrowserRouter, createRoutesFromElements } from 'react-router'
import HomePage from './pages/HomePage';
import MainLayout from './layouts/MainLayout';
import HeroesPage from './pages/HeroesPage';
import HeroPage, { heroLoader } from './pages/HeroPage';
import NotFoundPage from './pages/NotFoundPage';
import AddHeroPage from './pages/AddHeroPage';
import EditHeroPage from './pages/EditHeroPage';
import DoomsdayPage from './pages/DoomsdayPage';
import { addHero, updateHero, deleteHero, teamsLoader } from './api';

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<MainLayout />} >
    <Route index element={ <HomePage />} />
    <Route path='heroes' element={ <HeroesPage />} />
    <Route path='add-hero' element={ <AddHeroPage addHeroSubmit={addHero} />} loader={teamsLoader} />
    <Route path='heroes/:id' element={ <HeroPage deleteHero={deleteHero} />} loader={heroLoader} errorElement={<NotFoundPage />} />
    <Route path='edit-hero/:id' element={ <EditHeroPage updateHeroSubmit={updateHero} />} loader={heroLoader} errorElement={<NotFoundPage />} />
    <Route path='doomsday' element={ <DoomsdayPage />} />
    <Route path='*' element={ <NotFoundPage />} />
    </Route>
  )
);

const App = () => {
  return <RouterProvider router = {router} />
}

export default App
