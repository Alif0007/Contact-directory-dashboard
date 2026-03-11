import ContactTable from "@/components/contact-table";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-900 text-white  w-full">
      <main className="container mx-auto py-8 px-4">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold mb-2">Contact Directory</h1>
          <p className="text-gray-400">
            Manage your contacts easily.
          </p>
        </div>
        <ContactTable />
      </main>
    </div>
  );
}
