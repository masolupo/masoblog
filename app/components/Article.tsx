"use client";

import Image from "next/image";
import React, { useState } from "react";

const Article = () => {
	const [img, setImg] = useState("/d.png");

	return (
		<div className="space-y-5 w-full">
			<div className="category-style text-center">PENSIERI</div>
			<div className="font font-extrabold text-3xl text-center font-play">
				Pensieri assurdi sulla vita del mindset cim
			</div>
			<div className="text-sm font-play">
				Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque
				reiciendis doloremque, soluta deleniti voluptate quod, eum laborum
				voluptatum, quisquam odio labore rerum. Voluptates numquam cupiditate ab
				delectus quia, quo recusandae?
			</div>
			<div className="category-style text-center">By Masolupo</div>
			<button
				className="text-center border"
				onClick={() => {
					if (img === "/d.png") setImg("/asd.jpg");
					else setImg("/d.png");
				}}
			>
				test img
			</button>
			<div className="aspect-video relative">
				<Image
					src={img}
					alt="wanm"
					sizes="100vw"
					fill
					style={{ objectFit: "cover" }}
				/>
			</div>
			<div>
				Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nisi minima
				nostrum optio magnam corporis vitae quae labore, corrupti repudiandae
				delectus natus totam accusamus nobis aperiam sit ea voluptatum
				exercitationem voluptatibus? Eligendi, ab, est deserunt, ducimus enim
				dolore harum iusto rerum voluptatibus culpa expedita veniam. Veritatis
				iusto repellendus eius dicta ea, at molestiae itaque pariatur illum,
				iure maxime commodi. Reprehenderit, possimus! Repudiandae, doloribus,
				possimus debitis facere odit reiciendis voluptatem dolor sint numquam
				saepe sunt tempore illo, placeat omnis perspiciatis quis cupiditate quae
				ipsa! Earum sed sequi nisi quibusdam debitis iste itaque! Ipsam, nulla
				sunt. Blanditiis at veritatis suscipit fuga fugiat doloremque aperiam
				eaque autem nihil placeat? Maiores sapiente deserunt, natus error
				laboriosam obcaecati officia beatae omnis quia commodi dolores aliquam
				magnam? At atque aperiam earum deleniti, necessitatibus labore
				accusantium dolore veritatis, officia voluptates est quos quod, eveniet
				ipsum hic ipsa. Consequuntur aspernatur fugit officiis, reiciendis quis
				porro illo repudiandae magnam temporibus. Amet optio excepturi natus
				velit iste porro nemo voluptatem aperiam iusto beatae tempore blanditiis
				culpa, quidem dolor reiciendis explicabo id facilis! Consequatur sint
				veritatis ratione sed delectus facilis corporis nemo? Consectetur quidem
				hic voluptatibus similique, natus fugit? Ipsa et id earum eos, provident
				molestiae dolores? Sunt repellat qui obcaecati velit minima maiores
				repellendus atque illum voluptatum. Aspernatur sit nobis corporis. Rem
				beatae numquam quisquam autem neque quasi. Sequi maiores in sapiente
				fuga aperiam eos molestias earum amet nisi. Aliquam quidem illum sed eum
				consectetur quo laborum expedita quas illo rerum? Reprehenderit, est!
				Culpa illo veniam sit voluptas quia ad illum veritatis nam autem iste?
				Facere iure accusantium hic expedita eos fugiat eius, praesentium
				necessitatibus velit quaerat, eveniet aperiam modi sequi. Et error
				praesentium quo consectetur, repellat dicta voluptatem! Voluptatem
				perspiciatis praesentium corporis, ut harum nesciunt saepe ratione
				veniam unde? Praesentium aperiam sapiente minus quae fuga libero facere
				veritatis unde a.
			</div>
		</div>
	);
};

export default Article;
