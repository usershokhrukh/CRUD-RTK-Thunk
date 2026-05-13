import React, {useEffect} from "react";
import {useDispatch, useSelector} from "react-redux";
import {addModalToggle, filmsGet} from "./features/filmSlice";
import "./App.css";
import FilmsTable from "./components/FilmsTable";
import AddModal from "./components/AddModal";
import EditModal from "./components/EditModal";
import ViewModal from "./components/ViewModal";
const App = () => {
  const {films, isLoading, isError, addModal, editModal, viewModal} = useSelector(
    (state) => state?.films,
  );
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(filmsGet());
  }, []);

  return (
    <div>
      {isError ? (
        <p className="border-red-800 p-[10px] border text-[13px] rounded-[8px] bg-red-900 text-red-400">
          {isError}
        </p>
      ) : null}
      {isLoading ? (
        <p className="text-center py-[30px] text-[13px] font-bold">
          loading...
        </p>
      ) : null}

      <div className="m-auto flex justify-end max-w-[2000px]  w-[80%] p-[70px]">
        <button
          onClick={() => {
            dispatch(addModalToggle());
          }}
          className="py-[4px] px-[10px] hover:cursor-pointer rounded-[8px] bg-green-800 text-white hover:bg-green-600 active:bg-green-900"
        >
          add
        </button>
      </div>
      <FilmsTable />
      {addModal ? <AddModal /> : null}
      {editModal ? <EditModal /> : null}
      {viewModal? <ViewModal /> : null}
    </div>
  );
};

export default App;
