import Contact from "./Contact"
import Introduction from "./Introduction"
import ProjectsSection from "./ProjectsSection"
import SkillsSection from "./SkillSection"

function App() {
  return (
    <div className="w-full bg-[#06010a]">
      <Introduction/>
        <div className='h-[1px] bg-slate-300 my-4'></div>
        <SkillsSection/>
         <div className='h-[1px] bg-slate-300 my-4'></div>
         <ProjectsSection/>
         <div className='h-[1px] bg-slate-300 my-4'></div>
      <Contact/>

    </div>
  )
}

export default App
//bg-[#06010a]