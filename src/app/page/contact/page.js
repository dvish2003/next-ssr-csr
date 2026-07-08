import React from 'react';

const Contact = () => {
  return (
    <section className="flex min-h-screen flex-col justify-center bg-white px-6 py-20 text-black sm:px-10 lg:px-20">
      <div className="max-w-4xl space-y-6">
        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.3em] text-black/60">Contact</p>
          <h1 className="text-4xl font-extrabold sm:text-5xl">Let’s build something simple and useful.</h1>
          <p className="max-w-2xl text-lg text-black/70">
            Use this section as a starter contact block for your project or business.
          </p>
        </div>

        <div className="flex flex-col gap-4 border border-black/10 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold">Email</h2>
            <p className="text-sm text-black/70">hello@sample.com</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold">Phone</h2>
            <p className="text-sm text-black/70">+1 234 567 890</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold">Location</h2>
            <p className="text-sm text-black/70">Remote / Worldwide</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
