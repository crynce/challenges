import React from "react";

const Card = () => {
  return (
    <div className="h-64 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-3xl py-2 px-6 shadow-sm border-dashed border-2 flex flex-col justify-between space text-gray-300 dark:text-slate-700 transition-all w-1/3">
      <h2 className="text-2xl self-start  text-white">Flexbox</h2>
      <div className="card-content overflow-hidden line-clamp-6">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Non fugiat
        neque alias exercitationem incidunt aperiam ipsum sequi iure ratione
        excepturi, cumque numquam adipisci, deleniti doloribus libero fugit
        dolor rerum odio? Lorem ipsum dolor sit amet consectetur adipisicing
        elit. Soluta tempora repellendus perspiciatis doloribus exercitationem?
        In necessitatibus, exercitationem magnam accusantium saepe minima
        dolorum quo, quaerat, consequatur totam molestias labore alias! Et!
      </div>
      <footer className="footer">footer</footer>
    </div>
  );
};

export default Card;
