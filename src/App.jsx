import About from "./components/About";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import Project from "./components/Project";
import Skills from "./components/Skills";

function App() {

	return (
		<>
			<Navbar />
			<Home />
			<div className="flex items-center justify-center gap-4 py-8">
				<div className="w-24 h-[1px] bg-gradient-to-r from-transparent to-[#5DA9FF]" />
				<span className="text-[#5DA9FF] text-2xl font-semibold">{'</>'}</span>
				<div className="w-24 h-[1px] bg-gradient-to-l from-transparent to-[#5DA9FF]" />
			</div>
			<About />
			<div className="flex items-center justify-center gap-4 py-8">
				<div className="w-24 h-[1px] bg-gradient-to-r from-transparent to-[#5DA9FF]" />
				<span className="text-[#5DA9FF] text-2xl font-semibold">{'</>'}</span>
				<div className="w-24 h-[1px] bg-gradient-to-l from-transparent to-[#5DA9FF]" />
			</div>
			<Skills />
			<div className="flex items-center justify-center gap-4 py-8">
				<div className="w-24 h-[1px] bg-gradient-to-r from-transparent to-[#5DA9FF]" />
				<span className="text-[#5DA9FF] text-2xl font-semibold">{'</>'}</span>
				<div className="w-24 h-[1px] bg-gradient-to-l from-transparent to-[#5DA9FF]" />
			</div>
			<Experience />
			<div className="flex items-center justify-center gap-4 py-8">
				<div className="w-24 h-[1px] bg-gradient-to-r from-transparent to-[#5DA9FF]" />
				<span className="text-[#5DA9FF] text-2xl font-semibold">{'</>'}</span>
				<div className="w-24 h-[1px] bg-gradient-to-l from-transparent to-[#5DA9FF]" />
			</div>
			<Project />
			<div className="flex items-center justify-center gap-4 py-8">
				<div className="w-24 h-[1px] bg-gradient-to-r from-transparent to-[#5DA9FF]" />
				<span className="text-[#5DA9FF] text-2xl font-semibold">{'</>'}</span>
				<div className="w-24 h-[1px] bg-gradient-to-l from-transparent to-[#5DA9FF]" />
			</div>
			<Contact />
			<Footer />
		</>
	)
}

export default App;