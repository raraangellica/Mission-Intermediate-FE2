import { useState, useEffect, useRef } from "react";
import Button from "../atoms/Button.jsx";
import { ArrowRight, ArrowLeft, Star, Trash, SquarePen } from "lucide-react";
import MovieCard from "../molecules/MovieCard.jsx";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";

const Management = () => {
  const [newMovie, setNewMovie] = useState(() => {
    const saved = localStorage.getItem("newMovie");
    return saved ? JSON.parse(saved) : [];
  });
  const [title, setTitle] = useState("");
  const [star, setStar] = useState("");
  const [editId, setEditId] = useState(null);

  const ImageMovie = "/public/images/rio.png";

  useEffect(() => {
    localStorage.setItem("newMovie", JSON.stringify(newMovie));
  }, [newMovie]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !star.trim()) return;

    if (editId) {
      setNewMovie(
        newMovie.map((m) => (m.id === editId ? { ...m, title, star } : m)),
      );
      setEditId(null);
    } else {
      setNewMovie([...newMovie, { id: Date.now(), title, star }]);
    }
    setTitle("");
    setStar("");
  };
  const handleEdit = (m) => {
    setEditId(m.id);
    setTitle(m.title);
    setStar(m.star);
  };

  const handleDelete = (id) => {
    setNewMovie(newMovie.filter((m) => m.id !== id));
  };

  return (
    <div className="min-screen flex flex-col items-center ">
      <h1 className="text-2xl font-bold text-center mt-4">Manage Movies</h1>
      <form
        onSubmit={handleSubmit}
        className="w-50 h-65 md:50 items-center mt-5"
      >
        <label className=" w-full h-3">Judul Film</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Masukan Judul Film"
          className="w-full p-2 mb-4 border rounded"
        />
        <label className=" w-full h-3">Rating</label>
        <input
          type="text"
          value={star}
          onChange={(e) => setStar(e.target.value)}
          placeholder="Masukan Judul Film"
          className="w-full p-2 mb-4 border rounded"
        />
        <button className="w-full h-5 bg-blue-500">
          {editId ? "Simpan Perubahan" : "Tambahkan Film"}
        </button>
      </form>
      <div className=" w-full mx-auto  pl-5 min-w-90 max-w-360 h-58.75 py-5 md:py-10 md:px-20 md:h-77">
        <h3>Segera Hadir</h3>
        <div className="min-w-80 w-full  max-w-360 min-h-50 flex gap-1 overflow-x-auto  md:overflow-hidden">
          {newMovie.map((m) => (
            <div
              key={m.id}
              className=" flex flex-col shrink-0  h-full w-30 gap-2 "
            >
              <img src={ImageMovie} alt={m.title} className="w-30 h-30" />
              <div className="flex flex-col gap-1">
                <h3 className="text-xl font-bold">{m.title}</h3>
                <p className="flex justify-start">
                  Rating: <Star className="w-5 flex items-center" /> {m.star}
                </p>
              </div>
              <div className="flex items-center justify-between h-5">
                <Button
                  onClick={() => handleEdit(m)}
                  variant=" w-5 h-5 md:w-10 md:h-10 bg-blue-500 flex items-center justify-center "
                >
                  <SquarePen />
                </Button>
                <Button
                  onClick={() => handleDelete(m.id)}
                  variant="w-5 h-5 md:w-10 md:h-10 bg-red-500 flex items-center justify-center"
                >
                  <Trash />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Management;

export const Section5 = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    // Ambil data dari key yang SAMA dengan yang ada di file Management
    const saved = localStorage.getItem("newMovie");
    if (saved) {
      setMovies(JSON.parse(saved));
    }
  }, []);
  const sliderRef = useRef(null);
  const slide = (direction) => {
    const { current } = sliderRef;
    const scrollAmount = 300;
    if (direction === "left") {
      current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    } else {
      current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };
  return (
    <section className="mx-auto pl-5 min-w-85 max-w-360 h-48 mt-5 md:py-10 md:px-20 md:h-128 ">
      <h3 className="text-bold text-xl leading-[120%] tracking-normal md:text-[32px] md:leading-[110%]">
        Segera Hadir
      </h3>
      <div className="relative group w-full max-w-[1280px] h-auto object-contain mt-5 md:h-[365px]">
        <button
          onClick={() => slide("left")}
          className="absolute rounded-full left-[-25px] top-1/2 -translate-y-1/2 z-10 bg-[rgba(47,51,52,1)] p-2 text-white opacity-0 group-hover:opacity-100 transition-opacity hidden md:block"
        >
          <ArrowLeft />
        </button>

        <div
          ref={sliderRef}
          className="flex gap-4 md:gap-6 w-full overflow-x-auto scroll-smooth md:overflow-hidden h-full snap-x snap-mandatory"
        >
          {movies.slice(0, 100).map((movie) => (
            <div
              key={movie.id}
              className="shrink-0 snap-start h-full md:hover:scale-110"
            >
              <MovieCard variant="v2">
                <MovieCard.Image
                  variant="var2"
                  src="/images/rio.png"
                  alt={movie.title}
                />
                <MovieCard.TitleRate name={movie.title} rate={movie.star} />
              </MovieCard>
            </div>
          ))}
        </div>

        <button
          onClick={() => slide("right")}
          className="absolute rounded-full right-[-25px] right-0 top-1/2 -translate-y-1/2 z-10 bg-[rgba(47,51,52,1)] p-2 text-white opacity-0 group-hover:opacity-100 transition-opacity hidden md:block"
        >
          <ArrowRight />
        </button>
      </div>
    </section>
  );
};
