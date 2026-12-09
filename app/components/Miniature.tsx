import Image from "next/image";

const Miniature = () => {
	return (
		<div className="flex space-x-4">
			<div className=" aspect-square relative h-35">
				<Image
					alt="bomboclat"
					src="/asd.jpg"
					sizes="100vw"
					fill
					style={{ objectFit: "cover" }}
				/>
			</div>
			<div className="flex flex-col space-y-2">
				<div className="category-style">PENSIERI</div>
				<div className="font-extrabold text-xl/6 flex-1 font-title">
					Riflessioni di vita vera wanm o frat aksnd
				</div>
				<div className="category-style">By Masolupo</div>
			</div>
		</div>
	);
};

export default Miniature;
