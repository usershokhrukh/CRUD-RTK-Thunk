import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {useActionState} from "react";
import {toast} from "react-toastify";

export const filmsGet = createAsyncThunk("filmsGet", async () => {
  const request = await fetch(" http://localhost:3333/movies");
  const response = await request.json();
  return response;
});

export const filmDelete = createAsyncThunk("filmDelete", async (id) => {
  const request = await fetch(`http://localhost:3333/movies/${id}`, {
    method: "DELETE",
  });
  const response = await request.json();
  return response;
});
export const filmAdd = createAsyncThunk("filmAdd", async (film) => {
  const request = await fetch("http://localhost:3333/movies", {
    method: "POST",
    body: JSON.stringify(film),
  });
  const response = await request.json();
  return response;
});
export const oneFilmGet = createAsyncThunk("oneFilmGet", async (id) => {
  const request = await fetch(`http://localhost:3333/movies/${id}`);
  const response = await request.json();
  return response;
});
export const editFilm = createAsyncThunk("editFilm", async (film) => {
  const request = await fetch(`http://localhost:3333/movies/${film.id}`, {
    method: "PUT",
    body: JSON.stringify(film),
  });
  const response = await request.json();
  return response;
});

const filmsSlice = createSlice({
  name: "films",
  initialState: {
    films: [],
    isError: null,
    isLoading: false,
    addModal: false,
    editModal: false,
    oneFilm: {},
    viewModal: false,
  },
  reducers: {
    addModalToggle: (state) => {
      state.addModal = !state.addModal;
    },
    editModalToggle: (state) => {
      state.editModal = !state.editModal;
    },
    viewModalToggle: (state) => {
      state.viewModal = !state.viewModal;
    },
  },
  extraReducers: (builder) => {
    ///films
    builder.addCase(filmsGet.pending, (state) => {
      state.isLoading = true;
      state.isError = null;
    });

    builder.addCase(filmsGet.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isError = null;
      state.films = action?.payload;
    });

    builder.addCase(filmsGet.rejected, (state, action) => {
      state.isLoading = false;
      state.isError = action?.error?.message;
    });

    ///filmAdd
    builder.addCase(filmAdd.fulfilled, (state, action) => {
      toast.success("film successfully added!");
    });
    builder.addCase(filmAdd.rejected, (state, action) => {
      toast.success("Could not add the film!");
      state.isError = action?.error?.message;
    });

    ///One film get
    builder.addCase(oneFilmGet.fulfilled, (state, action) => {
      state.oneFilm = action?.payload;
    });
    builder.addCase(oneFilmGet.rejected, (state, action) => {
      state.isError = action?.error?.message;
    });

    //edit film

    builder.addCase(editFilm.fulfilled, (state, action) => {
      if (action.payload.error) {
        toast.error("Could not edit the film!");
      } else {
        toast.success("film successfully edited!");
      }
    });
    builder.addCase(editFilm.rejected, (state, action) => {
      state.isError = action?.error?.message;
    });
  },
});

export default filmsSlice.reducer;
export const {addModalToggle, editModalToggle, viewModalToggle} = filmsSlice.actions;
