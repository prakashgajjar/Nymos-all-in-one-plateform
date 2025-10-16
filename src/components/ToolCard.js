const ToolCard = ({ icon, name, description, isNew }) => (
  <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 border border-transparent hover:border-red-500 p-6 flex flex-col items-start text-left relative overflow-hidden">
      {isNew && (
        <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">New!</div>
      )}
      <div className="mb-4">{icon}</div>
      <h3 className="font-bold text-gray-800 text-lg mb-2">{name}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
  </div>
);

export default ToolCard;