import React from "react";
import { FaSearch } from "react-icons/fa";

export const NavSearch = () => {
	return (
		<div className="border-2 flex gap-3 items-center justify-center w-full border-solid border-black/50 rounded-full pl-4 pr-0.5 py-1">
			<input
				type="search"
				className="w-full border-none! "
				id="product-search"
				placeholder="Search for anything..."
			/>
			<div className="bg-orange-500 text-white p-3 rounded-full">
				<FaSearch />
			</div>
		</div>
	);
};
