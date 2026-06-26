export default function TestimonialSection() {
  return (
    <section id="tentang" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">

        {/* CTA Banner */}
        <div className="mt-16 bg-purple-600 rounded-3xl p-10 text-center text-white">
          <h3 className="text-2xl font-bold mb-3">
            Siap Buat Caption yang Lebih Menarik?
          </h3>
          <p className="text-purple-200 mb-6">Mulai buat Caption dengan AI.</p>
          <a
            href="/generator"
            className="inline-block bg-white text-purple-500 font-bold px-8 py-3 rounded-xl hover:bg-purple-50 transition-colors shadow-lg"
          >
           Coba Sekarang!
          </a>
        </div>
      </div>
    </section>
  );
}