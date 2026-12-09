import Miniature from "./components/Miniature";
import Article from "./components/Article";

const Home = () => {
	return (
		<>
			<div className="flex space-x-11">
				<div className="flex flex-col space-y-10 w-4/10 items-center">
					<Miniature />
					<div className=" border border-gray-200 w-9/10"></div>
					<Miniature />
					<div className=" border border-gray-200 w-9/10"></div>
					<Miniature />
					<div className=" border border-gray-200 w-9/10"></div>
					<Miniature />
					<div className=" border border-gray-200 w-9/10"></div>
					<Miniature />
					<div className=" border border-gray-200 w-9/10"></div>
					<Miniature />
					<div className=" border border-gray-200 w-9/10"></div>
					<Miniature />
					<div className=" border border-gray-200 w-9/10"></div>
					<Miniature />
				</div>
				<div className="min-h-screen w-0 border border-gray-200"></div>
				<div className="w-6/10">
					<Article />
				</div>
			</div>
		</>
	);
};

export default Home;
