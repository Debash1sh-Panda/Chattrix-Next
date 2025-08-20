"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object().shape({
  firstName: yup.string().required("First name is required"),
  lastName: yup.string().required("Last name is required"),
  email: yup
    .string()
    .email("Invalid email")
    .required("Email is required"),
  phone: yup
    .string()
    .matches(/^[0-9]+$/, "Phone must be digits only")
    .min(10, "Phone must be at least 10 digits")
    .required("Phone number is required"),
  password: yup
    .string()
    .min(8, "Password must be at least 8 characters")
    .matches(/[a-z]/, "Password must contain a lowercase letter")
    .matches(/[A-Z]/, "Password must contain an uppercase letter")
    .matches(/[0-9]/, "Password must contain a number")
    .matches(/[@$!%*?&]/, "Password must contain a special character")
    .required("Password is required"),
  terms: yup.boolean().oneOf([true], "You must accept the Terms"),
  marketing: yup.boolean(),
});

export default function Home() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    console.log("Form Submitted:", data);
  };

  return (
    <div className="min-h-screen w-full flex justify-center items-center">
      <div className="flex min-h-screen w-[100vw] items-center justify-center gap-10 px-6">
        <div className="h-full w-[40vw] md:flex flex-col justify-center items-center text-white space-y-4 hidden">
          <h1 className="text-4xl font-bold">Design with us</h1>
          <p className="text-xl text-gray-300 mb-7">
            Access to thousands of design <br />
            resources and templates
          </p>

          <div className="relative w-[200px] h-[200px] sm:w-[250px] sm:h-[250px] md:w-[200px] md:h-[200px] lg:w-[350px] lg:h-[350px] mt-4">
            {/* <div className="absolute top-0 left-0 w-full h-full bg-blue-500 clip-path-pentagon transform rotate-12"></div> */}
          </div>
        </div>

        <div
          style={{
            clipPath: "inset(20px 30px 40px 10px)",
            backgroundColor: "blue", // The triangle is blue
            color: "red", // Text inside will be red
            width: "100px", // You should give width
            height: "100px", // and height, otherwise it won’t show properly
          }}
        >
          ▲
        </div>

        <div className="bg-white md:p-10 p-5 rounded-2xl shadow-md md:w-[40vw] w-[320px]">
          <h1 className="mb-6 text-2xl font-semibold text-black">
            Sign up now
          </h1>

          <form
            className="flex flex-col gap-4"
            onSubmit={handleSubmit(onSubmit)}
          >
            <div className="flex gap-3">
              <div className="flex flex-col w-1/2">
                <label className="text-sm font-medium mb-1 text-black">
                  First name
                </label>
                <input
                  type="text"
                  {...register("firstName")}
                  className="border border-gray-300 rounded-md p-2 focus:outline-none"
                />
                {errors.firstName && (
                  <p className="text-red-500 text-xs">
                    {errors.firstName.message}
                  </p>
                )}
              </div>
              <div className="flex flex-col w-1/2">
                <label className="text-sm font-medium mb-1 text-black">
                  Last name
                </label>
                <input
                  type="text"
                  {...register("lastName")}
                  className="border border-gray-300 rounded-md p-2 focus:outline-none"
                />
                {errors.lastName && (
                  <p className="text-red-500 text-xs">
                    {errors.lastName.message}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-col">
              <label className="text-sm font-medium mb-1 text-black">
                Email address
              </label>
              <input
                type="email"
                {...register("email")}
                className="border border-gray-300 rounded-md p-2 focus:outline-none"
              />
              {errors.email && (
                <p className="text-red-500 text-xs">{errors.email.message}</p>
              )}
            </div>

            <div className="flex flex-col">
              <label className="text-sm font-medium mb-1 text-black">
                Phone number
              </label>
              <input
                type="text"
                {...register("phone")}
                className="border border-gray-300 rounded-md p-2 focus:outline-none"
              />
              {errors.phone && (
                <p className="text-red-500 text-xs">{errors.phone.message}</p>
              )}
            </div>

            <div className="flex flex-col">
              <label className="text-sm font-medium mb-1 text-black">
                Password
              </label>
              <input
                type="password"
                {...register("password")}
                className="border border-gray-300 rounded-md p-2 focus:outline-none"
              />
              {errors.password && (
                <p className="text-red-500 text-xs">
                  {errors.password.message}
                </p>
              )}
              <span className="text-xs text-black mt-1">
                Use 8 or more characters with a mix of letters, numbers &
                symbols
              </span>
            </div>

            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                {...register("terms")}
                className="mt-1 accent-black"
              />
              <span className="text-sm text-gray-700">
                By creating an account, I agree to our{" "}
                <a href="#" className="text-gray-500 underline">
                  Terms of use
                </a>{" "}
                and{" "}
                <a href="#" className="text-blue-600 underline">
                  Privacy Policy
                </a>
                .
              </span>
            </div>
            {errors.terms && (
              <p className="text-red-500 text-xs">{errors.terms.message}</p>
            )}

            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                {...register("marketing")}
                className="mt-1 accent-black"
              />
              <span className="text-sm text-gray-700">
                By creating an account, I am also consenting to receive SMS
                messages and emails, including product updates and promotions.
              </span>
            </div>

            <div className="flex items-center gap-2 mt-4">
              <button
                type="submit"
                className="bg-gray-300 text-gray-800 px-6 py-2 rounded-full hover:bg-gray-400 transition"
              >
                Sign up
              </button>
              <p className="text-sm text-gray-700">
                Already have an account?{" "}
                <a href="#" className="text-blue-600 underline">
                  Log in
                </a>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
