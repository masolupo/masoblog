import Image from "next/image";

const Miniature = () => {
	return (
		<div className="flex space-x-2">
			<div className=" aspect-square relative h-35">
				<Image
					alt="bomboclat"
					src="/asd.jpg"
					fill
					style={{ objectFit: "cover" }}
				/>
			</div>
			<div className="flex flex-col space-y-2">
				<div className="font-bold text-xs">PENSIERI</div>
				<div className=" font-extrabold text-lg/5 flex-1">
					Riflessioni di vita vera wanm o frat aksnd
				</div>
				<div className=" font-bold text-xs">by Masolupo</div>
			</div>
		</div>
	);
};

export default Miniature;
