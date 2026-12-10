"use client";

import { MenuIcon } from "lucide-react";
import { X } from "lucide-react";
import { Trash } from "lucide-react";
import { Plus } from "lucide-react";
import { Pencil } from "lucide-react";
import { Home } from "lucide-react";

import Link from "next/link";
import { useState } from "react";

const Navbar = () => {
	const [open, setOpen] = useState(false);

	return (
		<div>
			<div className="border text-black bg-white py-3 px-4 relative flex items-center space-x-10">
				<button className="cursor-pointer" onClick={() => setOpen(true)}>
					<MenuIcon />
				</button>
				<Link href="/">
					<Home />
				</Link>
				<Link href="/article">uanm</Link>
				<Link className="category-style" href="/">
					PENSIERI
				</Link>
				<Link className="category-style" href="/">
					TECNOLOGIA
				</Link>
			</div>
			<div className="">
				<div
					className={` bg-black text-white flex w-sm fixed transition-transform duration-500 ease-in-out top-0 h-full border-r z-10 ${open ? "" : " -translate-x-1/1"}`}
				>
					<div className="flex  w-full p-8">
						<div className=" space-y-5 flex flex-col">
							<button className="sidebar-item" onClick={() => setOpen(false)}>
								<Plus className="w-4" />
								<Link href="/add-article">Aggiungi un articolo</Link>
							</button>
							<button className="sidebar-item">
								<Trash className="w-4" />
								<div>Rimuovi un articolo</div>
							</button>
							<button className="sidebar-item">
								<Pencil className="w-4" />
								<div>Modifica un articolo</div>
							</button>
							<div className=""></div>
							<button className="sidebar-item">
								<Plus className="w-4" />
								<div>Aggiungi una categoria</div>
							</button>
							<button className="sidebar-item">
								<Trash className="w-4" />
								<div>Rimuovi una categoria</div>
							</button>
							<button className="sidebar-item">
								<Pencil className="w-4" />
								<div>Modifica una categoria</div>
							</button>
						</div>
						<div
							className={`flex flex-1 items-start justify-end transition-opacity delay-150 duration-300 ${open ? " opacity-100" : " opacity-0"}`}
						>
							<button className="cursor-pointer" onClick={() => setOpen(false)}>
								<X />
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Navbar;
