import { Plus, Wifi } from "lucide-react";

const cards = [
  {
    number: "4321",
    type: "VISA",
    primary: true,
  },
  {
    number: "9876",
    type: "MASTERCARD",
    primary: false,
  },
];

const MyCards = () => {
  return (
    <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-950">My Cards</h2>
          <p className="text-sm text-slate-600">
            Manage your debit and credit cards
          </p>
        </div>

        <button className="flex items-center gap-2 text-sm font-semibold text-blue-600">
          <Plus size={19} />
          Add Card
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {cards.map((card) => (
          <div
            key={card.number}
            className={`relative min-h-38.75 overflow-hidden rounded-2xl p-6 ${
              card.primary
                ? "bg-linear-to-br from-blue-500 to-blue-700 text-white shadow-lg shadow-blue-200"
                : "border border-slate-200 bg-linear-to-br from-slate-50 to-blue-100 text-gray-950"
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">LumeBank</h3>
              <Wifi size={24} className="rotate-90" />
            </div>

            <div className="mt-4">
              <div className="flex h-8 w-11 items-center justify-center rounded-md border border-yellow-600/30 bg-linear-to-br from-yellow-200 to-yellow-400">
                <div className="h-5 w-7 rounded border border-yellow-600/40" />
              </div>
            </div>

            <p className="mt-3 font-mono tracking-widest">
              •••• •••• •••• {card.number}
            </p>

            <div className="mt-3 flex items-end justify-between">
              <span className="text-xs font-medium tracking-wide">
                ASHISH PANDIT
              </span>

              <span className="text-xl font-black italic">
                {card.type === "VISA" ? (
                  "VISA"
                ) : (
                  <span className="flex -space-x-2">
                    <span className="h-6 w-6 rounded-full bg-red-500" />
                    <span className="h-6 w-6 rounded-full bg-yellow-500/90" />
                  </span>
                )}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyCards;
