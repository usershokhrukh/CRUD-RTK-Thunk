import React, {useEffect, useState} from "react";
import {editFilm, editModalToggle} from "../features/filmSlice";
import {useDispatch, useSelector} from "react-redux";

const EditModal = () => {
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
    dispatch(editFilm(form));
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
        className="flex flex-wrap items-center justify-center flex-col gap-[10px] bg-gray-900 p-[30px] rounded-[8px] text-white"
      >
        <input
          required
          value={form?.posterUrl}
          onChange={handleChange}
          name="posterUrl"
          className="p-[8px] bg-gray-700 rounded-[5px] outline-none"
          type="url"
          placeholder="poster"
        />
        <input
          value={form?.title}
          required
          onChange={handleChange}
          name="title"
          className="p-[8px] bg-gray-700 rounded-[5px] outline-none"
          type="text"
          placeholder="name"
        />
        <input
          value={form?.genres}
          required
          onChange={handleChange}
          name="genres"
          className="p-[8px] bg-gray-700 rounded-[5px] outline-none"
          type="text"
          placeholder="genre"
        />
        <input
          value={form?.actors}
          required
          onChange={handleChange}
          name="actors"
          className="p-[8px] bg-gray-700 rounded-[5px] outline-none"
          type="text"
          placeholder="actors"
        />
        <input
          value={form?.director}
          required
          onChange={handleChange}
          name="director"
          className="p-[8px] bg-gray-700 rounded-[5px] outline-none"
          type="text"
          placeholder="director"
        />
        <input
          value={form?.runtime}
          required
          onChange={handleChange}
          name="runtime"
          className="p-[8px] bg-gray-700 rounded-[5px] outline-none"
          type="number"
          placeholder="runtime"
        />
        <input
          value={form?.year}
          required
          onChange={handleChange}
          name="year"
          className="p-[8px] bg-gray-700 rounded-[5px] outline-none"
          type="number"
          placeholder="year"
        />
        <input
          value={form?.plot}
          required
          onChange={handleChange}
          name="plot"
          className="p-[8px] bg-gray-700 rounded-[5px] outline-none"
          type="text"
          placeholder="plot"
        />
        <div className="flex w-full gap-[10px]">
          <button className="grow-[1] py-[4px] px-[10px] hover:cursor-pointer rounded-[8px] bg-green-800 text-white hover:bg-green-600 active:bg-green-900">
            edit
          </button>
          <button
            className="grow-[1] py-[4px] px-[10px] hover:cursor-pointer rounded-[8px] bg-yellow-900 text-white hover:bg-yellow-700 active:bg-yellow-950"
            onClick={() => {
              dispatch(editModalToggle());
            }}
          >
            cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditModal;
