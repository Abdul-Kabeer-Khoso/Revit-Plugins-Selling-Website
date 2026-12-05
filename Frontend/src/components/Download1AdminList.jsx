import { FaTrash, FaPen } from "react-icons/fa";

const Download1AdminList = ({
  id,
  revitVersion,
  description,
  handleEditRecord,
  handleDelete,
}) => {
  return (
    <div className="w-full flex justify-between items-start px-4 py-3 rounded-lg border border-gray-400">
      <div className="w-[80%]">
        <p className="font-semibold">Revit Version: {revitVersion}</p>

        <p className="mt-1 text-gray-700 break-words">{description}</p>
      </div>

      <div className="flex gap-3 pt-1">
        <FaPen
          onClick={() =>
            handleEditRecord({
              show: false,
              edit: true,
              id,
            })
          }
          className="hover:cursor-pointer"
          color="green"
        />

        <FaTrash
          onClick={() => handleDelete(id)}
          className="hover:cursor-pointer"
          color="red"
        />
      </div>
    </div>
  );
};

export default Download1AdminList;
