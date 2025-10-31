

export default function PurcasesPage() {
  // TODO: searchParams = { type: "level", id: "1" }

  return (
    <>
      

      <main className="grid md:grid-cols-4">
        <div className="hidden md:flex"></div>

        <div className="col-span-2 p-4 flex flex-col gap-8">
          <form className="px-4 py-6 flex flex-col gap-6 bg-indigo-900 rounded-md">
            <h1 className="mb-6 text-center text-3xl font-semibold">Purcase</h1>

            {/* ProductInfo */}
            <div className="mx-auto w-32 aspect-square bg-indigo-500 rounded-full"></div>
            <h3 className="text-center font-semibold">Dimond Level Up</h3>

            {/* ProductPricing */}
            <div className="py-4 mx-auto w-full max-w-xs flex flex-col gap-2">
              <div className="flex items-center justify-between text-sm text-gray-300">
                <span className={"text-sm font-semibold"}>Product Price</span>
                <span>10 USDT</span>
              </div>
              <div className="flex items-center justify-between text-sm text-gray-300">
                <span className={"text-sm font-semibold"}>Transaction Fee</span>
                <span>0.00001 SOL</span>
              </div>

              <hr className="mx-auto w-full border border-indigo-700 rounded-md" />
              <div className="flex items-center justify-between text-sm text-gray-300">
                <span className={"text-sm font-semibold"}>Total Cost</span>
                <span>10.1 USDT</span>
              </div>
            </div>

            <button className="h-12 w-full px-4 flex items-center justify-center bg-indigo-600 rounded-md hover:bg-indigo-500" type="submit">
              <span className="text-sm font-semibold">Purcase Now</span>
            </button>
          </form>
        </div>

        <div className="hidden md:flex"></div>
      </main>
    </>
  );
}

// import FriendsPage from "./friends";

// export default FriendsPage;
