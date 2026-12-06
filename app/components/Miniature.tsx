import Image from "next/image";

const Miniature = () => {
	return (
		<div className="flex space-x-2 max-w-md">
			<Image src={"/d.png"} alt="zio cai" width={160} height={160} />
			<div className="flex flex-col space-y-2 p-1">
				<div className="font-bold text-xs">PENSIERI</div>
				<div className=" font-extrabold text-2xl/6 flex-1">
					Riflessioni di vita vera wanm o frat ro cazz
				</div>
				<div className=" font-bold text-xs">by Masolupo</div>
			</div>
		</div>
	);
};

export default Miniature;
