import React, { useState } from "react";
import { Logo } from "../logo";
import { CategoryDropdown } from "./category-dropdown";
import { NavSearch } from "./nav-search";
import { FaCartShopping } from "react-icons/fa6";
import { FaHeart } from "react-icons/fa";
import { categories } from "../../lib/constant";
import Auth from "../auth/auth";

export const Navbar = () => {
	const [cat, setCat] = useState(categories);

	return (
		<div className="p-2 max-w-7xl mx-auto">
			{/* first part */}
			<div className="flex justify-between items-center gap-6 py-1">
				<div className="flex gap-2 items-center justify-center w-fit">
					<div
						onClick={() => {
							setCat((cat) => [...cat, { name: "New one", query: "new-one" }]);
						}}
					>
						{/* logo */}
						<Logo />
					</div>
					<div>
						{/* category dropdown */}
						<CategoryDropdown categories={cat} />
					</div>
				</div>
				<div className="w-full">
					{/* searchbar */}
					<NavSearch />
				</div>
				<div className="w-fit flex items-center justify-center gap-3">
					{/* signin and cart and favourite */}

					<button className="whitespace-nowrap ">
						<Auth />
					</button>
					<button className="text-2xl">
						<FaHeart />
					</button>

					<button className="text-2xl">
						<FaCartShopping />
					</button>
				</div>
			</div>

			{/* second part */}
			<div></div>
		</div>
	);
};
