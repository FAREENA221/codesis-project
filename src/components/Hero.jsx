export default function Hero() {
  return (
    <section className="flex flex-col md:flex-row items-center p-10 gap-10">
      <div className="md:w-[60%]">
        <p className="text-sm text-pink-600 font-semibold">
          — Welcome to the
        </p>
        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          Unprecedented <br />
          Era of <span className="text-pink-600">Real Estate</span> <br />
          Investing
        </h1>
        <p className="text-gray-500 mt-4">
          Lilypads uses sophisticated technologies for data-driven decisions...
        </p>

        <button className="mt-6 bg-purple-600 text-white px-6 py-3 rounded-lg cursor-pointer">
          Start Investing Now →
        </button>
        <div className="mt-10 flex gap-10">
          <div>
            <p className="text-3xl font-bold text-purple-600">658+</p>
            <p className="text-gray-400">Properties Registered</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-purple-600">685+</p>
            <p className="text-gray-400">Deals Cracked</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-purple-600">255+</p>
            <p className="text-gray-400">Investors</p>
          </div>
        </div>
      </div>
      <div className="md:w-[35%]">
        <img
          src="/bg-image-removebg-preview.png"
          className="rounded-xl shadow-xl w-full"
          alt="app mockup"
        />
      </div>
    </section>
  );
}
