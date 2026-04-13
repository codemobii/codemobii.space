import { About } from './components/About';
import { Contact } from './components/Contact';
import { ProfileIntro } from './components/ProfileIntro';
import { SideProjects } from './components/SideProjects';
import { WorkExperience } from './components/WorkExperience';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-2xl mx-auto px-6 sm:px-10 py-16 sm:py-20 flex flex-col gap-14">
        <ProfileIntro />
        <About />
        <WorkExperience />
        <SideProjects />
        <Contact />
      </div>
    </div>
  );
}

export default App;
