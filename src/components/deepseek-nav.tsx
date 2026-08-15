import React, { useState, useRef, useEffect } from "react";
import {
	FiSearch,
	FiShoppingCart,
	FiUser,
	FiX,
	FiMinus,
	FiPlus,
	FiFolder,
	FiMail,
	FiLock,
	FiUserPlus,
	FiLogIn,
	FiHome,
	FiSmartphone,
	FiBook,
	FiBriefcase,
	FiMusic,
	FiHeart,
	FiFeather,
	FiShoppingBag,
} from "react-icons/fi";
import { FaShoppingBag, FaStore, FaUserCircle } from "react-icons/fa";

const DeepSeekNavbar = () => {
	// State for modals
	const [isCartOpen, setIsCartOpen] = useState(false);
	const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
	const [isAuthOpen, setIsAuthOpen] = useState(false);
	const [isSignUp, setIsSignUp] = useState(false);

	// State for cart items
	const [cartItems, setCartItems] = useState([
		{ id: 1, name: "Wireless Headphones", price: 79.99, quantity: 2 },
		{ id: 2, name: "Smart Watch", price: 149.99, quantity: 1 },
		{ id: 3, name: "USB-C Cable", price: 19.99, quantity: 3 },
	]);

	// State for auth form
	const [authData, setAuthData] = useState({
		email: "",
		password: "",
		name: "",
	});

	// Refs for click outside detection
	const cartRef = useRef(null);
	const categoriesRef = useRef(null);
	const authRef = useRef(null);

	// Close modals when clicking outside
	useEffect(() => {
		const handleClickOutside = (event: any) => {
			if (cartRef.current && !cartRef?.current?.contains(event.target)) {
				setIsCartOpen(false);
			}
			if (
				categoriesRef.current &&
				!categoriesRef?.current?.contains(event.target)
			) {
				setIsCategoriesOpen(false);
			}
			if (authRef.current && !authRef?.current?.contains(event.target)) {
				setIsAuthOpen(false);
			}
		};

		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, []);

	// Cart functions
	const getCartTotal = () => {
		return cartItems.reduce(
			(total, item) => total + item.price * item.quantity,
			0,
		);
	};

	const getCartCount = () => {
		return cartItems.reduce((count, item) => count + item.quantity, 0);
	};

	const removeFromCart = (id) => {
		setCartItems(cartItems.filter((item) => item.id !== id));
	};

	const updateQuantity = (id, newQuantity) => {
		if (newQuantity <= 0) {
			removeFromCart(id);
		} else {
			setCartItems(
				cartItems.map((item) =>
					item.id === id ? { ...item, quantity: newQuantity } : item,
				),
			);
		}
	};

	// Auth functions
	const handleAuthSubmit = (e: any) => {
		e.preventDefault();
		if (isSignUp) {
			console.log("Sign Up:", authData);
			// Handle sign up logic
			alert(`Signing up with: ${authData.name} (${authData.email})`);
		} else {
			console.log("Sign In:", authData);
			// Handle sign in logic
			alert(`Signing in with: ${authData.email}`);
		}
		setIsAuthOpen(false);
		setAuthData({ email: "", password: "", name: "" });
	};

	const handleAuthChange = (e: any) => {
		setAuthData({ ...authData, [e.target.name]: e.target.value });
	};

	const toggleAuthMode = () => {
		setIsSignUp(!isSignUp);
		setAuthData({ email: "", password: "", name: "" });
	};

	// Categories data
	const categories = [
		{ icon: FiHome, name: "Home & Garden" },
		{ icon: FiSmartphone, name: "Electronics" },
		{ icon: FiBook, name: "Books" },
		{ icon: FiBriefcase, name: "Clothing" },
		// { icon: FiGamepad, name: "Gaming" },
		{ icon: FiMusic, name: "Music" },
		{ icon: FiHeart, name: "Health & Beauty" },
		{ icon: FiFeather, name: "Art & Crafts" },
	];

	return (
		<>
			<nav className="fixed top-0 left-0 right-0 h-[70px] bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 shadow-lg z-50 flex items-center justify-between px-4 md:px-8">
				{/* Logo */}
				<div className="flex items-center">
					<div className="flex items-center gap-2 cursor-pointer hover:scale-105 transition-transform">
						<FaShoppingBag className="text-white text-2xl" />
						<span className="text-white text-xl md:text-2xl font-bold">
							Shop
						</span>
					</div>
				</div>

				{/* Search Bar */}
				<div className="flex-1 max-w-md mx-4 hidden md:flex items-center bg-white rounded-full shadow-md overflow-hidden">
					<input
						type="text"
						placeholder="Search products..."
						className="flex-1 px-4 py-2 outline-none text-sm"
					/>
					<button className="px-4 py-2 bg-white hover:bg-gray-100 transition-colors">
						<FiSearch className="text-gray-600 text-lg" />
					</button>
				</div>

				{/* Mobile Search - Visible on small screens */}
				<div className="flex-1 max-w-sm mx-2 md:hidden">
					<div className="flex items-center bg-white/20 rounded-full px-3 py-1">
						<FiSearch className="text-white text-sm" />
						<input
							type="text"
							placeholder="Search..."
							className="flex-1 px-2 py-1 bg-transparent text-white placeholder-white/70 outline-none text-sm"
						/>
					</div>
				</div>

				{/* DeepSeekNavbar Actions */}
				<div className="flex items-center gap-1 md:gap-3">
					{/* Categories Button */}
					<div className="relative" ref={categoriesRef}>
						<button
							className="flex items-center gap-1 px-3 py-2 text-white hover:bg-white/20 rounded-full transition-all hover:scale-105 text-sm md:text-base"
							onClick={() => setIsCategoriesOpen(!isCategoriesOpen)}
						>
							<FiFolder className="text-lg" />
							<span className="hidden sm:inline">Categories</span>
						</button>

						{isCategoriesOpen && (
							<div className="absolute right-0 top-full mt-2 w-72 md:w-80 bg-white rounded-xl shadow-2xl p-4 animate-slideDown z-50">
								<div className="flex justify-between items-center mb-3 border-b pb-2">
									<h3 className="font-bold text-gray-800">Categories</h3>
									<button
										className="text-gray-400 hover:text-gray-600 transition-colors"
										onClick={() => setIsCategoriesOpen(false)}
									>
										<FiX className="text-xl" />
									</button>
								</div>
								<div className="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto">
									{categories.map((category, index) => (
										<div
											key={index}
											className="flex items-center gap-2 p-2 rounded-lg hover:bg-indigo-50 cursor-pointer transition-all hover:scale-105"
											onClick={() => {
												console.log(`Selected: ${category.name}`);
												setIsCategoriesOpen(false);
											}}
										>
											<category.icon className="text-indigo-600 text-lg" />
											<span className="text-sm text-gray-700">
												{category.name}
											</span>
										</div>
									))}
								</div>
							</div>
						)}
					</div>

					{/* Cart Button */}
					<div className="relative" ref={cartRef}>
						<button
							className="relative flex items-center gap-1 px-3 py-2 text-white hover:bg-white/20 rounded-full transition-all hover:scale-105 text-sm md:text-base"
							onClick={() => setIsCartOpen(!isCartOpen)}
						>
							<FiShoppingCart className="text-lg" />
							<span className="hidden sm:inline">Cart</span>
							{getCartCount() > 0 && (
								<span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
									{getCartCount()}
								</span>
							)}
						</button>

						{isCartOpen && (
							<div className="absolute right-0 top-full mt-2 w-80 md:w-96 bg-white rounded-xl shadow-2xl p-4 animate-slideDown z-50">
								<div className="flex justify-between items-center mb-3 border-b pb-2">
									<h3 className="font-bold text-gray-800">Shopping Cart</h3>
									<button
										className="text-gray-400 hover:text-gray-600 transition-colors"
										onClick={() => setIsCartOpen(false)}
									>
										<FiX className="text-xl" />
									</button>
								</div>

								<div className="max-h-80 overflow-y-auto">
									{cartItems.length === 0 ? (
										<div className="text-center py-8">
											<FiShoppingBag className="text-4xl text-gray-300 mx-auto mb-2" />
											<p className="text-gray-500">Your cart is empty</p>
										</div>
									) : (
										<>
											<div className="space-y-3">
												{cartItems.map((item) => (
													<div key={item.id} className="border-b pb-3">
														<div className="flex justify-between items-start">
															<div className="flex-1">
																<p className="font-medium text-gray-800 text-sm">
																	{item.name}
																</p>
																<p className="text-indigo-600 font-bold">
																	${item.price.toFixed(2)}
																</p>
															</div>
															<button
																className="text-gray-400 hover:text-red-500 transition-colors"
																onClick={() => removeFromCart(item.id)}
															>
																<FiX className="text-sm" />
															</button>
														</div>
														<div className="flex items-center gap-2 mt-1">
															<button
																className="p-1 border rounded hover:bg-gray-100 transition-colors"
																onClick={() =>
																	updateQuantity(item.id, item.quantity - 1)
																}
															>
																<FiMinus className="text-xs" />
															</button>
															<span className="w-6 text-center text-sm font-medium">
																{item.quantity}
															</span>
															<button
																className="p-1 border rounded hover:bg-gray-100 transition-colors"
																onClick={() =>
																	updateQuantity(item.id, item.quantity + 1)
																}
															>
																<FiPlus className="text-xs" />
															</button>
															<span className="ml-auto text-sm text-gray-600">
																${(item.price * item.quantity).toFixed(2)}
															</span>
														</div>
													</div>
												))}
											</div>

											<div className="mt-4 pt-3 border-t">
												<div className="flex justify-between items-center mb-3">
													<span className="font-bold text-gray-800">
														Total:
													</span>
													<span className="font-bold text-indigo-600 text-lg">
														${getCartTotal().toFixed(2)}
													</span>
												</div>
												<button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-2 rounded-lg font-medium hover:shadow-lg transition-all hover:scale-[1.02]">
													Proceed to Checkout
												</button>
											</div>
										</>
									)}
								</div>
							</div>
						)}
					</div>

					{/* Auth Button */}
					<div className="relative" ref={authRef}>
						<button
							className="flex items-center gap-1 px-3 py-2 text-white hover:bg-white/20 rounded-full transition-all hover:scale-105 text-sm md:text-base"
							onClick={() => setIsAuthOpen(!isAuthOpen)}
						>
							<FiUser className="text-lg" />
							<span className="hidden sm:inline">Sign In</span>
						</button>

						{isAuthOpen && (
							<div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-2xl p-6 animate-slideDown z-50">
								<div className="flex justify-between items-center mb-4">
									<h3 className="text-xl font-bold text-gray-800">
										{isSignUp ? "Create Account" : "Welcome Back"}
									</h3>
									<button
										className="text-gray-400 hover:text-gray-600 transition-colors"
										onClick={() => setIsAuthOpen(false)}
									>
										<FiX className="text-xl" />
									</button>
								</div>

								<form onSubmit={handleAuthSubmit} className="space-y-4">
									{isSignUp && (
										<div>
											<label className="block text-sm font-medium text-gray-700 mb-1">
												Full Name
											</label>
											<div className="relative">
												<FiUserPlus className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
												<input
													type="text"
													name="name"
													value={authData.name}
													onChange={handleAuthChange}
													placeholder="Enter your name"
													className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
													required
												/>
											</div>
										</div>
									)}

									<div>
										<label className="block text-sm font-medium text-gray-700 mb-1">
											Email Address
										</label>
										<div className="relative">
											<FiMail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
											<input
												type="email"
												name="email"
												value={authData.email}
												onChange={handleAuthChange}
												placeholder="Enter your email"
												className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
												required
											/>
										</div>
									</div>

									<div>
										<label className="block text-sm font-medium text-gray-700 mb-1">
											Password
										</label>
										<div className="relative">
											<FiLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
											<input
												type="password"
												name="password"
												value={authData.password}
												onChange={handleAuthChange}
												placeholder="Enter your password"
												className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
												required
											/>
										</div>
									</div>

									<button
										type="submit"
										className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-2 rounded-lg font-medium hover:shadow-lg transition-all hover:scale-[1.02] flex items-center justify-center gap-2"
									>
										{isSignUp ? (
											<>
												<FaUserCircle /> Sign Up
											</>
										) : (
											<>
												<FiLogIn /> Sign In
											</>
										)}
									</button>

									<p
										className="text-center text-sm text-indigo-600 cursor-pointer hover:text-indigo-800 transition-colors"
										onClick={toggleAuthMode}
									>
										{isSignUp
											? "Already have an account? Sign In"
											: "Don't have an account? Sign Up"}
									</p>
								</form>
							</div>
						)}
					</div>
				</div>
			</nav>

			{/* Spacer to prevent content from hiding behind fixed DeepSeeknavbar */}
			<div className="h-[70px]"></div>

			{/* Add custom animation keyframes */}
			<style jsx>{`
				@keyframes slideDown {
					from {
						opacity: 0;
						transform: translateY(-10px);
					}
					to {
						opacity: 1;
						transform: translateY(0);
					}
				}
				.animate-slideDown {
					animation: slideDown 0.3s ease-out;
				}
			`}</style>
		</>
	);
};

export default DeepSeekNavbar;
