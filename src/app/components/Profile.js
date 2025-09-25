
import React from "react";
import Avatar from "./Avatar";

export default function Profile({ profile, onUpdate }) {
  const [edit, setEdit] = React.useState(false);
  const [form, setForm] = React.useState(profile);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSave() {
    onUpdate(form);
    setEdit(false);
  }

  return (
    <div className="bg-white rounded shadow p-4 mb-6 flex flex-col items-center">
      <Avatar src={form.image} alt={form.name} />
      {!edit ? (
        <>
          <h2 className="text-xl font-semibold mt-2">{form.name}</h2>
          <p className="text-gray-700">Roll No: {form.rollno}</p>
          <p className="text-gray-700">Parent's Number: {form.parent}</p>
          <p className="text-gray-700">Address: {form.address}</p>
          <button
            className="mt-2 px-4 py-2 bg-blue-500 text-white rounded"
            onClick={() => setEdit(true)}
          >
            Edit Profile
          </button>
        </>
      ) : (
        <div className="w-full mt-2">
          <input
            className="border rounded px-2 py-1 w-full mb-2"
            name="name"
            value={form.name}
            onChange={handleChange}
          />
          <input
            className="border rounded px-2 py-1 w-full mb-2"
            name="parent"
            value={form.parent}
            onChange={handleChange}
          />
          <input
            className="border rounded px-2 py-1 w-full mb-2"
            name="address"
            value={form.address}
            onChange={handleChange}
          />
          <button
            className="px-4 py-2 bg-green-500 text-white rounded mr-2"
            onClick={handleSave}
          >
            Save
          </button>
          <button
            className="px-4 py-2 bg-gray-300 text-black rounded"
            onClick={() => setEdit(false)}
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}
