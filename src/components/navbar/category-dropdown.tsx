import React, { useState } from "react";
import { CiMenuFries } from "react-icons/ci";

// props serves as argunments to predefined params on a component

export const CategoryDropdown = (props: { categories: any }) => {
    const [open, setOpen] = useState(false); // inital state); open (false)
    

	return (
		<div className="relative">
			<button
				onClick={() => setOpen((open) => !open)}
				className="flex items-center justify-center gap-2 cursor-pointer"
			>
				<CiMenuFries />
				<p className="text-sm font-semibold">Categories</p>
			</button>

			{/* display various categories */}
			{open && (
				<div className="py-2 w-64 max-w-3xl h-fit max-h-80 overflow-scroll absolute flex flex-col items-start justify-start top-12 left-0 shadow-lg">
					{props?.categories?.map(
						(category: { name: string; path: string }) => {
							const { name, path } = category;
							return (
								<button className="text-base hover:underline transition-all duration-300 w-full text-left cursor-pointer px-8 py-2 hover:bg-gray-100">
									{name}
								</button>
							);
						},
					)}
				</div>
			)}
		</div>
	);
};

// global scope (variable )
// local scope (variable)
