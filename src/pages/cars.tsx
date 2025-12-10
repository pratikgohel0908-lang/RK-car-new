import { getDb } from "../lib/mongodb";
import Footer from "@/components/Footer";

export default function CarsPage({ cars }: { cars: any[] }) {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Main content */}
      <div className="flex-grow px-6 py-10">
        <h1 className="text-3xl font-bold mb-6 text-center" data-aos="fade-down">
          All Cars
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {cars.map((car, idx) => (
            <div
              key={car._id}
              className="bg-white shadow rounded-2xl overflow-hidden"
              data-aos="fade-up"
              data-aos-delay={idx * 100} // stagger effect
            >
              <img
                src={car.imageUrl || "/images/placeholder-car.jpg"}
                alt={`${car.make} ${car.model}`}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h2 className="font-semibold text-lg">
                  {car.make} {car.model}
                </h2>
                <p className="text-gray-600">
                  ${car.pricePerDay?.toLocaleString() || "-"}/day
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer with animation */}
      <div data-aos="fade-up">
        <Footer />
      </div>
    </div>
  );
}

export async function getServerSideProps() {
  try {
    const db = await getDb();
    const collection = db.collection("cars");

    const cars = await collection.find({}).toArray();

    return {
      props: {
        cars: JSON.parse(JSON.stringify(cars)),
      },
    };
  } catch (e) {
    console.error("Failed to fetch cars:", e);
    return { props: { cars: [] } };
  }
}
