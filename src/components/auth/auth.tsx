import React, { useState } from "react";
import { Login } from "./login";
import { SignIn } from "./sign-in";
import { CgClose } from "react-icons/cg";

const Auth = () => {
	const [login, setLogin] = useState(false);
	const [showModal, setShowModal] = useState(false);

	return (
		<div>
			<button onClick={() => setShowModal((showModal) => !showModal)}>
				Sign in
			</button>
			{showModal && (
				<div className="w-screen h-screen fixed top-0 left-0 bg-black/30 flex items-center justify-center">
					<div className="bg-white relative p-4 rounded-2xl shadow-2xl w-full max-w-2xl">
						<button
							onClick={() => setShowModal((showModal) => !showModal)}
							className="absolute bg-white rounded-full p-3 shadow-lg cursor-pointer right-12 top-6"
						>
							<CgClose />
						</button>
						<button onClick={() => setLogin((login) => !login)}>
							Register
						</button>
						{login ? <Login /> : <SignIn />}
					</div>
				</div>
			)}
		</div>
	);
};

export default Auth;
