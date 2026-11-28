import NavBar from "../componet/NavBar/NavBar";
import Home from "../section/home/home";
import About from "../section/about/about";
import Skills from "../section/skills/skills";
import Projects from "../section/projects/projects";
import Contact  from "../section/Contact/Contact";





function MainLayout() {
  return (
    <>
  <NavBar/>
         <Home/>
        <About/>
        <Skills/>
        <Projects/>
        <Contact/>
    </>
  );
}

export default MainLayout;