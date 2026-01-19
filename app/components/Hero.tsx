import React from "react";

const Hero = () => {
  return (
    <div className="my-40 w-full flex flex-col items-center justify-center">
      {/* <h1
        style={{
          backgroundImage: "url('/textimg.jpg')",
        }}
        className="text-7xl font-bold tracking-tight max-w-2xl text-center leading-tight text-transparent bg-clip-text bg-center bg-cover"
      >
        Unleash the power of intuitive finance
      </h1> */}
      <h1 className="text-7xl font-bold tracking-tight max-w-2xl text-center leading-tight text-transparent bg-gradient-to-b from-neutral-100 to-neutral-400 bg-clip-text">
        Unleash the power of intuitive finance
      </h1>
      <p className="text-white mx-auto max-w-3xl text-center text-lg selection:bg-amber-200 selection:text-black">
        Say goodbye to the outdated financial tools. Every small business owner,
        regardless of the background, can now manage their business like a pro.
        Simple. Intuitive. And never boring.
      </p>
      <div className="flex justify-center w-full max-w-lg mt-8">
        <input
          type="text"
          placeholder="Enter your email"
          className="mr-4 border border-neutral-600 px-4 py-2 rounded-xl placeholder:text-neutral-600 text-white flex-1 focus:outline-none focus:ring-1 focus:ring-sky-600"
        />
        <button className="px-4 py-2 rounded-xl text-white cursor-pointer border-neutral-700 border relative">
          <div className="absolute -bottom-px inset-x-0 w-full h-px bg-gradient-to-r from-transparent via-sky-600 to-transparent"></div>
          Join Waitlist
        </button>
      </div>
    </div>
  );
};

export default Hero;
