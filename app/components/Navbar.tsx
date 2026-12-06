"use client";

import { MenuIcon } from "lucide-react";
import { X } from "lucide-react";
import { Trash } from "lucide-react";
import { Plus } from "lucide-react";
import { Pencil } from "lucide-react";

import { useState } from "react";

const Navbar = () => {
	const [open, setOpen] = useState(false);

	return (
		<div>
			<div className="border text-black bg-white py-3 px-4 relative z-10">
				<button className="cursor-pointer" onClick={() => setOpen(!open)}>
					{open ? <X /> : <MenuIcon />}
				</button>
			</div>
			<div className="">
				<div
					className={` h-full py-3 bg-black text-white flex w-sm absolute transition-transform duration-500 ease-in-out top-0 border-r z-0 ${open ? "" : " -translate-x-1/1"}`}
				>
					<div className="w-full h-full py-30 space-y-5 flex flex-col">
						<button className="text-start px-10 cursor-pointer flex space-x-4 items-center">
							<Plus className="w-4" />
							<div>Aggiungi un articolo</div>
						</button>
						<button className="text-start px-10 cursor-pointer flex space-x-4 items-center">
							<Trash className="w-4" />
							<div>Rimuovi un articolo</div>
						</button>
						<button className="text-start px-10 cursor-pointer flex space-x-4 items-center">
							<Pencil className="w-4" />
							<div>Modifica un articolo</div>
						</button>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Navbar;
