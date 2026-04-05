import React, { useEffect, useState } from "react";
import axios from "axios";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Slide from "@mui/material/Slide";

let api = "http://37.27.29.18:8001/api/to-dos";
let api1 = "http://37.27.29.18:8001/images";
let api3 = "http://37.27.29.18:8001/completed";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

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
    <>
      <Button variant="outlined" onClick={() => setOpen(true)}>
        Add User
      </Button>

      {/* TABLE */}
      <div className="p-5">
        <table className="w-[90%] text-sm border">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Description</th>
              <th className="p-3 text-left">Images</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-t align-top">
                <td className="p-3 font-medium">{user.name}</td>

                <td className="p-3">{user.description}</td>

                <td className="p-3">
                  {user.images?.map((img) => (
                    <div key={img.id} className="mb-2">
                      <img
                        className="w-24 h-20 object-cover rounded"
                        src={`${api1}/${img.imageName}`}
                        alt=""
                      />
                      <div className="flex gap-1 mt-1">
                        <button
                          className="border px-1 text-xs"
                          onClick={() => deleteImage(img.id)}
                        >
                          Del
                        </button>
                        <button
                          className="border px-1 text-xs"
                          onClick={() => {
                            setIdxImage(user.id);
                            setOpenAddImage(true);
                          }}
                        >
                          Add
                        </button>
                      </div>
                    </div>
                  ))}
                </td>

                <td className="p-3">
                  <input
                    type="checkbox"
                    checked={user.isCompleted}
                    onChange={() => status(user.id)}
                  />
                  <p className={user.isCompleted ? "text-green-600" : "text-red-600"}>
                    {user.isCompleted ? "Active" : "Inactive"}
                  </p>
                </td>

                <td className="p-3 space-y-2">
                  <button
                    onClick={() => deleteUser(user.id)}
                    className="border px-2 py-1 rounded w-full"
                  >
                    Delete
                  </button>
                  <button
                    onClick={() => {
                      setSelectedId(user.id);
                      setEditName(user.name);
                      setEditDesc(user.description);
                      setOpenedit(true);
                    }}
                    className="border px-2 py-1 rounded w-full"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => {
                      setInfoUser(user);
                      setOpeninfo(true);
                    }}
                    className="border px-2 py-1 rounded w-full"
                  >
                    Info
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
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
    </>
  );
};

export default contacts;