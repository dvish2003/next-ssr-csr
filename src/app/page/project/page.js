import React from 'react';

const Project = () => {
  const projects = [
    { name: 'Starter UI', type: 'Landing page', description: 'Clean hero section with minimal structure.' },
    { name: 'Auth Flow', type: 'Login & register', description: 'Simple form pages with a polished layout.' },
    { name: 'Content Pages', type: 'About / Contact', description: 'Reusable sample sections for your app content.' },
  ];

  return (
    <section className="flex min-h-screen flex-col justify-center bg-white px-6 py-20 text-black sm:px-10 lg:px-20">
      <div className="max-w-5xl space-y-8">
        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.3em] text-black/60">Projects</p>
          <h1 className="text-4xl font-extrabold sm:text-5xl">Sample project cards for quick presentation.</h1>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {projects.map((item) => (
            <div key={item.name} className="border border-black/10 p-5">
              <p className="mb-3 text-sm uppercase tracking-[0.2em] text-black/50">{item.type}</p>
              <h2 className="text-xl font-semibold">{item.name}</h2>
              <p className="mt-2 text-sm text-black/70">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Project;
