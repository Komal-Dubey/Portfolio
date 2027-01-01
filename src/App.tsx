import { useState } from "react";
import { Contact } from "./components/Contact";
import { Dock } from "./components/Dock";
import { Experience } from "./components/Experience";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";

export default function App() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));

  function changeTheme(next: boolean) {
    document.documentElement.classList.toggle("dark", next);
    localStorage.theme = next ? "dark" : "light";
    setDark(next);
  }

  return (
    <>
      <Header dark={dark} onDark={changeTheme} />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <Skills />
      </main>
      <Contact />
      <Dock />
    </>
  );
}
