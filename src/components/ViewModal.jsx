import React, {useEffect, useState} from "react";
import {viewModalToggle} from "../features/filmSlice";
import {useDispatch, useSelector} from "react-redux";

const ViewModal = () => {
  const dispatch = useDispatch();
  const [form, setForm] = useState({
    id: null,
    posterUrl: "https://",
    title: "",
    genres: "",
    actors: "",
    director: "",
    runtime: "",
    year: "",
    plot: "",
  });
  const {oneFilm} = useSelector((state) => state?.films);

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value.trim(),
    });
  };

  useEffect(() => {
    setForm({
      id: oneFilm.id,
      posterUrl: oneFilm.posterUrl,
      title: oneFilm.title,
      genres: oneFilm.genres,
      actors: oneFilm.actors,
      director: oneFilm.director,
      runtime: oneFilm.runtime,
      year: oneFilm.year,
      plot: oneFilm.plot,
    });
  }, [oneFilm]);
  return (
    <div className="fixed top-0 left-0 min-h-[100vh] h-screen w-full flex items-center justify-center backdrop-blur-[5px] z-2">
      <form
        onSubmit={handleSubmit}
        className="flex w-[600px] flex-wrap items-center justify-center flex-col gap-[10px] bg-gray-900 p-[30px] rounded-[8px] text-white"
      >
        <img width={200} height={100} src={form.posterUrl} alt={form.title} />
        <input
          disabled
          value={form?.title}
          required
          name="title"
          className="p-[8px] w-full bg-gray-700 rounded-[5px] outline-none"
          type="text"
          placeholder="name"
        />
        <input
          disabled
          value={form?.genres}
          required
          name="genres"
          className="p-[8px] w-full bg-gray-700 rounded-[5px] outline-none"
          type="text"
          placeholder="genre"
        />
        <input
          disabled
          value={form?.actors}
          required
          name="actors"
          className="p-[8px] w-full bg-gray-700 rounded-[5px] outline-none"
          type="text"
          placeholder="actors"
        />
        <input
          disabled
          value={form?.director}
          required
          name="director"
          className="p-[8px] w-full bg-gray-700 rounded-[5px] outline-none"
          type="text"
          placeholder="director"
        />
        <input
          disabled
          value={form?.runtime}
          required
          name="runtime"
          className="p-[8px] w-full bg-gray-700 rounded-[5px] outline-none"
          type="number"
          placeholder="runtime"
        />
        <input
          disabled
          value={form?.year}
          required
          name="year"
          className="p-[8px] w-full bg-gray-700 rounded-[5px] outline-none"
          type="number"
          placeholder="year"
        />
        <textarea
          disabled
          value={form?.plot}
          required
          name="plot"
          className="p-[8px] w-full min-h-[100px] bg-gray-700 rounded-[5px] outline-none"
          type="text"
          placeholder="plot"
        />
        <div className="flex w-full gap-[10px]">
          <button
            className="grow-[1] py-[4px] px-[10px] hover:cursor-pointer rounded-[8px] bg-yellow-900 text-white hover:bg-yellow-700 active:bg-yellow-950"
            onClick={() => {
              dispatch(viewModalToggle());
            }}
          >
            close
          </button>
        </div>
      </form>
    </div>
  );
};

export default ViewModal;
