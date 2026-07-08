import React from 'react';

const About = () => {
  const details = [
    { title: 'Mission', text: 'Build practical interfaces that stay simple and easy to use.' },
    { title: 'Approach', text: 'Focus on clear structure, strong spacing, and readable content.' },
    { title: 'Value', text: 'Make every page feel polished without overcomplicating the design.' },
  ];

  return (
    <section className="flex min-h-screen flex-col justify-center bg-white px-6 py-20 text-black sm:px-10 lg:px-20">
      <div className="max-w-5xl space-y-8">
        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.3em] text-black/60">About</p>
          <h1 className="text-4xl font-extrabold sm:text-5xl">A lightweight concept built for clarity.</h1>
          <p className="max-w-2xl text-lg text-black/70">
            This section introduces the purpose of the app with a simple, modern visual style.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {details.map((item) => (
            <div key={item.title} className="border border-black/10 p-5">
              <h2 className="mb-2 text-xl font-semibold">{item.title}</h2>
              <p className="text-sm text-black/70">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
