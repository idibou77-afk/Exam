import React, { useEffect, useState } from "react";
import axios from "axios";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Slide from "@mui/material/Slide";
import {
  Smartphone,
  Monitor,
  Watch,
  Headphones,
  Camera,
  Gamepad2,
  Pencil,
  Trash2,
  Info,
  Plus
} from "lucide-react";

let api = "http://37.27.29.18:8001/api/to-dos";
let api1 = "http://37.27.29.18:8001/images";
let api3 = "http://37.27.29.18:8001/completed";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const iconProps = {
  size: 32,
  strokeWidth: 1.5,
  color: "#6B7280",
};

const icons = [
  <Smartphone {...iconProps} />,
  <Monitor {...iconProps} />,
  <Watch {...iconProps} />,
  <Headphones {...iconProps} />,
  <Camera {...iconProps} />,
  <Gamepad2 {...iconProps} />,
];

const contacts = () => {
  const [users, setUsers] = useState([]);
  const [open, setOpen] = useState(false);
  const [openedit, setOpenedit] = useState(false);
  const [openAddImage, setOpenAddImage] = useState(false);
  const [openinfo, setOpeninfo] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editDesc, setEditDesc] = useState("");
  const [infoUser, setInfoUser] = useState(null);
  const [idxImage, setIdxImage] = useState(null);

  const handleClose = () => setOpen(false);
  const handleCloseedit = () => setOpenedit(false);
  const handleCloseAddImage = () => setOpenAddImage(false);
  const handleCloseinfo = () => setOpeninfo(false);

  async function get() {
    let { data } = await axios.get(api);
    setUsers(data.data);
  }

  useEffect(() => {
    get();
  }, []);

  async function addUser(e) {
    e.preventDefault();
    let addForm = new FormData();
    addForm.append("Name", e.target["inpName"].value);
    addForm.append("Description", e.target["ipndec"].value);

    let files = e.target["inpimg"].files;
    for (let i = 0; i < files.length; i++) {
      addForm.append("Images", files[i]);
    }

    await axios.post(api, addForm);
    get();
    handleClose();
  }

  async function editUser(e) {
    e.preventDefault();
    await axios.put(`${api}?id=${selectedId}`, {
      id: selectedId,
      name: editName,
      description: editDesc,
    });
    get();
    handleCloseedit();
  }

  async function deleteUser(id) {
    await axios.delete(`${api}?id=${id}`);
    get();
  }

  async function deleteImage(id) {
    await axios.delete(`${api}/images/${id}`);
    get();
  }

  async function addImage(e) {
    e.preventDefault();
    let imageForm = new FormData();
    let files = e.target["inpAddImage"].files;

    for (let i = 0; i < files.length; i++) {
      imageForm.append("Images", files[i]);
    }

    await axios.post(`${api}/${idxImage}/images`, imageForm);
    get();
    handleCloseAddImage();
  }

  async function status(id) {
    await axios.put(`${api3}?id=${id}`);
    get();
  }

  return (
    <div className="p-6 bg-white border-2 border-dashed border-blue-300 rounded-xl">

      
      <div className="flex justify-between mb-6">
        <div className="flex gap-6 text-sm">
          <button className="border-b-2 border-blue-500 text-blue-600">
            Categories
          </button>
          <button className="text-gray-500">Brands</button>
          <button className="text-gray-500">Banners</button>
        </div>

        <Button variant="contained" onClick={() => setOpen(true)}>
          + Add new
        </Button>
      </div>

      <input
        placeholder="Search..."
        className="border px-3 py-2 rounded-md mb-6 w-60"
      />

     
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {users.map((user, i) => (
          <div
            key={user.id}
            className="border rounded-xl p-4 flex flex-col items-center relative hover:shadow hover:border-blue-400 transition"
          >
            
            <div className="absolute top-2 right-2 flex gap-2">
              <Pencil
                size={16}
                className="text-blue-500 cursor-pointer"
                onClick={() => {
                  setSelectedId(user.id);
                  setEditName(user.name);
                  setEditDesc(user.description);
                  setOpenedit(true);
                }}
              />
              <Trash2
                size={16}
                className="text-red-500 cursor-pointer"
                onClick={() => deleteUser(user.id)}
              />
            </div>

        
            <div className="mb-3">
              {icons[i % icons.length]}
            </div>

          
            <p className="text-sm text-gray-700 text-center font-medium">
              {user.name}
            </p>

            {/* STATUS */}
            <div className="flex items-center gap-2 mt-2">
              <input
                type="checkbox"
                checked={user.isCompleted}
                onChange={() => status(user.id)}
              />
              <span className={user.isCompleted ? "text-green-600" : "text-red-600"}>
                {user.isCompleted ? "Active" : "Inactive"}
              </span>
            </div>

            
            <button
              onClick={() => {
                setIdxImage(user.id);
                setOpenAddImage(true);
              }}
              className="mt-3 text-xs border px-2 py-1 rounded flex items-center gap-1"
            >
              <Plus size={14} /> Image
            </button>

            {/* INFO */}
            <button
              onClick={() => {
                setInfoUser(user);
                setOpeninfo(true);
              }}
              className="mt-2 text-xs text-blue-500 flex items-center gap-1"
            >
              <Info size={14} /> Info
            </button>
          </div>
        ))}
      </div>

      

      <Dialog open={open} TransitionComponent={Transition} onClose={handleClose}>
        <DialogTitle>Add User</DialogTitle>
        <DialogContent>
          <form onSubmit={addUser} className="flex flex-col gap-3 mt-2">
            <input name="inpName" placeholder="Name" required />
            <input name="ipndec" placeholder="Description" required />
            <input name="inpimg" type="file" multiple />
            <button type="submit">Add</button>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={openAddImage} onClose={handleCloseAddImage}>
        <DialogTitle>Add Image</DialogTitle>
        <DialogContent>
          <form onSubmit={addImage} className="flex flex-col gap-3 mt-2">
            <input name="inpAddImage" type="file" multiple />
            <button type="submit">Upload</button>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={openedit} onClose={handleCloseedit}>
        <DialogTitle>Edit User</DialogTitle>
        <DialogContent>
          <form onSubmit={editUser} className="flex flex-col gap-3 mt-2">
            <input value={editName} onChange={(e) => setEditName(e.target.value)} />
            <input value={editDesc} onChange={(e) => setEditDesc(e.target.value)} />
            <button type="submit">Save</button>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={openinfo} onClose={handleCloseinfo}>
        <DialogTitle>User Info</DialogTitle>
        <DialogContent>
          {infoUser && (
            <div className="w-[400px]">
              <p>{infoUser.name}</p>
              <p>{infoUser.description}</p>
              {infoUser.images?.map((img) => (
                <img
                  key={img.id}
                  src={`${api1}/${img.imageName}`}
                  className="w-full h-40 object-cover mt-2 rounded"
                  alt=""
                />
              ))}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default contacts;