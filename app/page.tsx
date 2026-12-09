import Miniature from "./components/Miniature";
import Article from "./components/Article";

const Home = () => {
	return (
		<>
			<div className="flex space-x-11">
				<div className="flex flex-col space-y-14 w-4/10">
					<Miniature />
					<Miniature />
					<Miniature />
					<Miniature />
					<Miniature />
					<Miniature />
					<Miniature />
					<Miniature />
				</div>
				<div className="w-6/10">
					<Article />
				</div>
			</div>
		</>
	);
};

export default Home;
