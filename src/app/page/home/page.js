import React from 'react';

const HomePage = () => {
  const highlights = [
    'Modern UI patterns',
    'Fast SSR and CSR setup',
    'Clean component structure',
  ];

  return (
    <section className="flex min-h-screen flex-col justify-center bg-white px-6 py-20 text-black sm:px-10 lg:px-20">
      <div className="max-w-4xl space-y-6">
        <p className="text-sm uppercase tracking-[0.3em] text-black/60">Sample Home</p>
        <h1 className="text-4xl font-extrabold sm:text-6xl">A simple starter experience for your next project.</h1>
        <p className="max-w-2xl text-lg text-black/70">
          This page shows a clean layout with sample content so you can quickly preview the structure.
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          {highlights.map((item) => (
            <span key={item} className="rounded-full border border-black/20 px-4 py-2 text-sm">
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomePage;
