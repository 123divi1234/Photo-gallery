  export default function PhotoCard({ photo, isFavourite, toggleFavourite }) {
  return (
    <div className="border rounded-lg overflow-hidden shadow">
      
      <img
        src={photo.download_url}
        alt={photo.author}
        className="w-full h-60 object-cover"
      />

      <div className="p-3 flex justify-between items-center">

        <p className="text-sm font-medium">{photo.author}</p>

        <button
          onClick={() => toggleFavourite(photo.id)}
          className="text-2xl cursor-pointer"
        >
          {isFavourite ? "❤️" : "🤍"}
        </button>

      </div>
    </div>
  );
}