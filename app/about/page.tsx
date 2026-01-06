export default function Page() {
    return (
        <main className="min-h-screen bg-white">
            <div className="max-w-4xl mx-auto px-4 py-16">
                {/* Header */}
                <section className="mb-12">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">About Me</h1>
                    <p className="text-lg text-gray-600">
                        Learn more about me.
                    </p>
                </section>

                {/* Mission Section */}
                <section className="mb-12">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">My goal</h2>
                    <p className="text-gray-700 leading-relaxed">
                        Add goal statement here.
                    </p>
                </section>
            </div>
        </main>
    );
}