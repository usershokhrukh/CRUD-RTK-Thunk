import {useDispatch, useSelector} from "react-redux";
import {editModalToggle, filmDelete, oneFilmGet, viewModalToggle} from "../features/filmSlice";

const FilmsTable = () => {
  const {films} = useSelector((state) => state?.films);
  const dispatch = useDispatch();
  return (
    <div className="p-[1%] w-[80%] m-auto border-collapse max-w-[2000px]">
      <table className="w-full">
        <thead>
          <tr className="">
            <th className=" font-medium text-xl text-yellow-900 p-2">Poster</th>
            <th className=" font-medium text-xl text-yellow-900 p-2">Name</th>
            <th className=" font-medium text-xl text-yellow-900 p-2">Genre</th>
            <th className=" font-medium text-xl text-yellow-900 p-2">actors</th>
            <th className=" font-medium text-xl text-yellow-900 p-2">
              director
            </th>
            <th className=" font-medium text-xl text-yellow-900 p-2">
              runtime
            </th>
            <th className=" font-medium text-xl text-yellow-900 p-2">year</th>
            <th className=" font-medium text-xl text-yellow-900 p-2">plot</th>
            <th className=" font-medium text-xl text-yellow-900 p-2">action</th>
          </tr>
        </thead>
        <tbody>
          {films?.map(
            ({
              posterUrl,
              title,
              genres,
              actors,
              director,
              runtime,
              year,
              plot,
              id,
            }) => (
              <tr className="border">
                <th className="border bg-gray-300 text-[13px] font-normal p-[10px]">
                  <img
                    className="rounded-[8px]"
                    width={80}
                    height={80}
                    src={posterUrl}
                    alt={title}
                  />
                </th>
                <th className="border bg-gray-300 text-[13px] font-normal p-[10px]">
                  {title}
                </th>
                <th className="border bg-gray-300 text-[13px] font-normal p-[10px]">
                  {genres}
                </th>
                <th className="border bg-gray-300 text-[13px] font-normal p-[10px]">
                  {actors}
                </th>
                <th className="border bg-gray-300 text-[13px] font-normal p-[10px]">
                  {director}
                </th>
                <th className="border bg-gray-300 text-[13px] font-normal p-[10px]">
                  {runtime} min
                </th>
                <th className="border bg-gray-300 text-[13px] font-normal p-[10px]">
                  {year}
                </th>
                <th className="border bg-gray-300 text-[13px] font-normal p-[10px]">
                  {plot}
                </th>
                <th className="border bg-gray-300 text-[13px] font-normal p-[10px]">
                  <div className="flex gap-[10px]">
                    <button
                      onClick={() => {
                        dispatch(editModalToggle());
                        dispatch(oneFilmGet(id));
                      }}
                      className="py-[4px] px-[10px]  hover:cursor-pointer rounded-[8px] bg-yellow-800 text-white hover:bg-yellow-600 active:bg-yellow-900"
                    >
                      edit
                    </button>
                    <button
                      onClick={() => {
                        dispatch(filmDelete(id));
                      }}
                      className="py-[4px] px-[10px] hover:cursor-pointer rounded-[8px] bg-red-800 text-white hover:bg-red-600 active:bg-red-900"
                    >
                      delete
                    </button>
                    <button onClick={() => {
                      dispatch(oneFilmGet(id))
                      dispatch(viewModalToggle())
                    }} className="py-[4px] px-[10px] hover:cursor-pointer rounded-[8px] bg-gray-800 text-white hover:bg-gray-600 active:bg-gray-900">
                      view
                    </button>
                  </div>
                </th>
              </tr>
            ),
          )}
        </tbody>
      </table>
    </div>
  );
};

export default FilmsTable;
