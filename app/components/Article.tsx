import Image from "next/image";
import React from "react";

const Article = () => {
	return (
		<div className="space-y-5 w-full">
			<div className="font-bold text-xs text-center">PENSIERI</div>
			<div className="font font-extrabold text-3xl text-center">
				Pensieri assurdi sulla vita del mindset cim
			</div>
			<div className="text-sm">
				Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque
				reiciendis doloremque, soluta deleniti voluptate quod, eum laborum
				voluptatum, quisquam odio labore rerum. Voluptates numquam cupiditate ab
				delectus quia, quo recusandae?
			</div>
			<div className="font-bold text-xs text-center">By Masolupo</div>
			<Image src="/d.png" alt="wanm" width={600} height={600} />
		</div>
	);
};

export default Article;
