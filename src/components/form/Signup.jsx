import React, { useState } from "react";

const SignupForm = () => {
    const [formData, setFormData] = useState({
        first_name: "Comfort",
        last_name: "",
        email: "",
        password: "",
        confirm_password: "",
    });

    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (field, value) => {
        setFormData({
            ...formData,
            [field]: value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        console.log("FORM SUBMITTED!");
        console.log(formData);

        alert("Signup successful! Check the Console for your form data.");
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="p-5 rounded-lg shadow-lg"
        >
            <h1 className="text-center my-5 font-bold text-2xl">
                Sign up to Proceed
            </h1>

            <div className="flex flex-col w-full gap-2">
                <label htmlFor="first_name">First Name</label>
                <input
                    id="first_name"
                    name="first_name"
                    type="text"
                    value={formData.first_name}
                    onChange={(e) =>
                        handleChange("first_name", e.target.value)
                    }
                    className="border border-solid p-3"
                />
            </div>

            <div className="flex flex-col w-full gap-2 mt-4">
                <label htmlFor="last_name">Last Name</label>
                <input
                    id="last_name"
                    name="last_name"
                    type="text"
                    value={formData.last_name}
                    onChange={(e) =>
                        handleChange("last_name", e.target.value)
                    }
                    className="border border-solid p-3"
                />
            </div>

            <div className="flex flex-col w-full gap-2 mt-4">
                <label htmlFor="email">Email</label>
                <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                        handleChange("email", e.target.value)
                    }
                    className="border border-solid p-3"
                />
            </div>

            <div className="flex flex-col w-full gap-2 mt-4">
                <label htmlFor="password">Password</label>

                <div className="flex">
                    <input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        value={formData.password}
                        onChange={(e) =>
                            handleChange("password", e.target.value)
                        }
                        className="border border-solid p-3 flex-1"
                    />

                    <button
                        type="button"
                        onClick={() =>
                            setShowPassword(!showPassword)
                        }
                        className="px-4 border bg-gray-200"
                    >
                        {showPassword ? "Hide" : "Show"}
                    </button>
                </div>
            </div>

            <div className="flex flex-col w-full gap-2 mt-4">
                <label htmlFor="confirm_password">
                    Confirm Password
                </label>

                <input
                    id="confirm_password"
                    name="confirm_password"
                    type="password"
                    value={formData.confirm_password}
                    onChange={(e) =>
                        handleChange(
                            "confirm_password",
                            e.target.value
                        )
                    }
                    className="border border-solid p-3"
                />
            </div>

            <div className="mt-8 mb-2">
                <button
                    type="submit"
                    className="px-6 py-2 bg-green-600 text-white hover:bg-green-600/80 transition-all duration-300 cursor-pointer"
                >
                    Sign up
                </button>
            </div>
        </form>
    );
};

export default SignupForm;