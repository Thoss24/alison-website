export default function Page() {
    return (
        <main className="min-h-screen bg-background">
            <div className="max-w-4xl mx-auto px-4 py-20">
                {/* Header */}
                <section className="mb-16">
                    <h1 className="text-5xl font-heading font-semibold text-text mb-6">
                        Get in Touch
                    </h1>

                    <div className="h-1 w-24 bg-primary rounded-full mb-6" />

                    <p className="text-lg font-body text-text-muted max-w-2xl leading-relaxed">
                        I'd love to hear from you. Reach out to begin your healing journey.
                    </p>
                </section>

                {/* Phone Number Section */}
                {/* Phone Number Section */}
                <section className="mb-12 rounded-2xl bg-white p-10 shadow-sm border border-primary/20 hover:border-primary/40 transition-colors">
                    <h2 className="text-3xl font-heading font-semibold text-primary mb-4">
                        Call Me
                    </h2>

                    <p className="font-body text-text-muted mb-4 leading-relaxed">
                        For bookings or inquiries, feel free to call:
                    </p>


                    <a href="tel:+441234567890"
                        className="inline-flex items-center text-2xl font-heading font-semibold text-primary hover:text-secondary transition-colors">

                        {/* Add phone number here */}
                        +44 1234 567890
                    </a>
                </section>

                {/* Enquiry Form Section - Look into options like Resend to handle email enquiries */}
                <section className="mb-12 rounded-2xl bg-secondary/10 p-10 border border-secondary/30">
                    <h2 className="text-3xl font-heading font-semibold text-secondary mb-4">
                        Send an Enquiry
                    </h2>

                    <p className="font-body text-text-muted mb-6 leading-relaxed">
                        Have a question or ready to book a session? Send me a message and I'll get back to you soon.
                    </p>

                    <form className="space-y-4">
                        <div>
                            <label htmlFor="name" className="block font-body text-text font-semibold mb-2">
                                Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                required
                                className="w-full px-4 py-3 rounded-lg border border-secondary/40 focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20 bg-white font-body text-text placeholder:text-text-light"
                                placeholder="Your name"
                            />
                        </div>

                        <div>
                            <label htmlFor="email" className="block font-body text-text font-semibold mb-2">
                                Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                required
                                className="w-full px-4 py-3 rounded-lg border border-secondary/40 focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20 bg-white font-body text-text placeholder:text-text-light"
                                placeholder="your.email@example.com"
                            />
                        </div>

                        <div>
                            <label htmlFor="phone" className="block font-body text-text font-semibold mb-2">
                                Phone Number <span className="text-text-light font-normal">(optional)</span>
                            </label>
                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                className="w-full px-4 py-3 rounded-lg border border-secondary/40 focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20 bg-white font-body text-text placeholder:text-text-light"
                                placeholder="+44 1234 567890"
                            />
                        </div>

                        <div>
                            <label htmlFor="message" className="block font-body text-text font-semibold mb-2">
                                Message
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                required
                                rows={6}
                                className="w-full px-4 py-3 rounded-lg border border-secondary/40 focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20 bg-white font-body text-text placeholder:text-text-light resize-none"
                                placeholder="Tell me about what you're looking for..."
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full px-6 py-3 bg-accent text-white rounded-lg hover:bg-primary transition-colors font-body font-semibold"
                        >
                            Send Message
                        </button>
                    </form>
                </section>

                {/* Facebook Posts Section */}
                <section className="mb-12 rounded-2xl bg-white p-10 shadow-sm border border-primary/20">
                    <h2 className="text-3xl font-heading font-semibold text-primary mb-4">
                        Latest Updates
                    </h2>

                    <p className="font-body text-text-muted mb-6 leading-relaxed">
                        Follow my journey and stay updated with the latest news.
                    </p>

                    {/* Facebook API integration will go here */}
                    <div className="bg-background rounded-lg p-6 border border-primary/10">
                        <p className="font-body text-text-light text-center">
                            Facebook posts will appear here
                        </p>
                    </div>
                </section>

            </div>
        </main>
    );
}