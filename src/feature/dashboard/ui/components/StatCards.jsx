import {
  Wallet,
  ArrowLeftRight,
  CreditCard,
  Landmark,
  TrendingUp,
} from "lucide-react";

const stats = [
  {
    title: "Total Balance",
    value: "₹2,84,500.00",
    change: "+4.2%",
    description: "vs last month",
    icon: Wallet,
    positive: true,
  },
  {
    title: "Total Transactions",
    value: "156",
    change: "+12%",
    description: "",
    icon: ArrowLeftRight,
    positive: true,
  },
  {
    title: "Active Cards",
    value: "2",
    change: "0%",
    description: "",
    icon: CreditCard,
    positive: false,
  },
  {
    title: "Linked Accounts",
    value: "1",
    change: "+1",
    description: "",
    icon: Landmark,
    positive: true,
  },
];

const StatCards = () => {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="flex items-center gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <Icon size={29} strokeWidth={2.2} />
              </div>

              <div className="min-w-0">
                <p className="text-sm font-medium text-slate-600">
                  {item.title}
                </p>

                <h2 className="mt-2 text-2xl font-bold text-gray-950">
                  {item.value}
                </h2>

                <div className="mt-2 flex items-center gap-1 text-sm">
                  {item.positive ? (
                    <TrendingUp size={17} className="text-green-600" />
                  ) : (
                    <span className="text-slate-400">—</span>
                  )}

                  <span
                    className={
                      item.positive
                        ? "font-semibold text-green-600"
                        : "text-slate-500"
                    }
                  >
                    {item.change}
                  </span>

                  <span className="text-slate-500">{item.description}</span>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StatCards;
