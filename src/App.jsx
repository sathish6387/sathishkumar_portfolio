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
				<div className="w-24 h-[1px] bg-gradient-to-r from-transparent to-[#D6DEE8]" />
				<span className="text-[#2F6F9F] text-2xl font-semibold">{'</>'}</span>
				<div className="w-24 h-[1px] bg-gradient-to-l from-transparent to-[#D6DEE8]" />
			</div>
			<About />
			<div className="flex items-center justify-center gap-4 py-8">
				<div className="w-24 h-[1px] bg-gradient-to-r from-transparent to-[#D6DEE8]" />
				<span className="text-[#2F6F9F] text-2xl font-semibold">{'</>'}</span>
				<div className="w-24 h-[1px] bg-gradient-to-l from-transparent to-[#D6DEE8]" />
			</div>
			<Skills />
			<div className="flex items-center justify-center gap-4 py-8">
				<div className="w-24 h-[1px] bg-gradient-to-r from-transparent to-[#D6DEE8]" />
				<span className="text-[#2F6F9F] text-2xl font-semibold">{'</>'}</span>
				<div className="w-24 h-[1px] bg-gradient-to-l from-transparent to-[#D6DEE8]" />
			</div>
			<Experience />
			<div className="flex items-center justify-center gap-4 py-8">
				<div className="w-24 h-[1px] bg-gradient-to-r from-transparent to-[#D6DEE8]" />
				<span className="text-[#2F6F9F] text-2xl font-semibold">{'</>'}</span>
				<div className="w-24 h-[1px] bg-gradient-to-l from-transparent to-[#D6DEE8]" />
			</div>
			<Project />
			<div className="flex items-center justify-center gap-4 py-8">
				<div className="w-24 h-[1px] bg-gradient-to-r from-transparent to-[#D6DEE8]" />
				<span className="text-[#2F6F9F] text-2xl font-semibold">{'</>'}</span>
				<div className="w-24 h-[1px] bg-gradient-to-l from-transparent to-[#D6DEE8]" />
			</div>
			<Contact />
			<Footer />
		</>
	)
}

export default App;