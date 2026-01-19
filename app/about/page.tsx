export default function Page() {
    return (
        <main className="min-h-screen bg-background font-body">
            <div className="max-w-4xl mx-auto px-4 py-20">

                {/* Header */}
                <section className="mb-16">
                    <h1 className="text-5xl font-heading font-semibold text-text mb-6">
                        About Me
                    </h1>

                    <div className="h-1 w-24 bg-primary rounded-full mb-6" />

                    <p className="text-lg text-text-muted font-body max-w-2xl">
                        Learn more about me.
                    </p>
                </section>

                {/* Mission Section */}
                <section className="mb-12 rounded-2xl bg-white p-10 shadow-sm border border-primary/20 hover:border-primary/40 transition-colors">
                    <h2 className="text-3xl font-heading text-primary mb-4">
                        My Goal
                    </h2>

                    <p className="text-text leading-relaxed">
                        Add goal statement here.
                    </p>
                </section>

            </div>
        </main>
    );
}
