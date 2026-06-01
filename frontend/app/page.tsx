import Navbar from "../components/Navbar";

export default function Home() {

  return (

    <main className="min-h-screen bg-gray-100">

      <Navbar />

      <section className="p-10">

        <h1 className="text-5xl font-bold text-center mb-12">

          Discover Best Services Near You

        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* CARD 1 */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
              alt="Restaurant"
              className="h-56 w-full object-cover"
            />

            <div className="p-5">

              <h2 className="text-2xl font-bold">
                Spice Garden
              </h2>

              <p className="text-gray-600 mt-2">
                Restaurant • Indore
              </p>

              <p className="mt-3 text-yellow-500">
                ⭐ 4.5
              </p>

            </div>

          </div>


          {/* CARD 2 */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

            <img
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085"
              alt="Cafe"
              className="h-56 w-full object-cover"
            />

            <div className="p-5">

              <h2 className="text-2xl font-bold">
                Cafe Mocha
              </h2>

              <p className="text-gray-600 mt-2">
                Cafe • Indore
              </p>

              <p className="mt-3 text-yellow-500">
                ⭐ 4.7
              </p>

            </div>

          </div>


          {/* CARD 3 */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

            <img
              src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438"
              alt="Gym"
              className="h-56 w-full object-cover"
            />

            <div className="p-5">

              <h2 className="text-2xl font-bold">
                Fitness Hub
              </h2>

              <p className="text-gray-600 mt-2">
                Gym • Indore
              </p>

              <p className="mt-3 text-yellow-500">
                ⭐ 4.8
              </p>

            </div>

          </div>

        </div>

      </section>

    </main>

  );

}
