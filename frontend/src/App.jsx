import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [form, setForm] = useState({ title: "", amount: "", category: "" });
  const [data, setData] = useState([]);
  const [editId, setEditId] = useState(null);

  const fetchData = async () => {
    const res = await axios.get("https://crudformbackend-cnj4.onrender.com/api/expenses");
    setData(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await axios.put(`https://crudformbackend-cnj4.onrender.com/api/expenses/${editId}`, form);
      setEditId(null);
    } else {
      await axios.post("https://crudformbackend-cnj4.onrender.com/api/expenses", form);
    }

    setForm({ title: "", amount: "", category: "" });
    fetchData();
  };

  const handleDelete = async (id) => {
    await axios.delete(`https://crudformbackend-cnj4.onrender.com/api/expenses/${id}`);
    fetchData();
  };

  const handleEdit = (item) => {
    setForm(item);
    setEditId(item._id);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-96">

        <h1 className="text-2xl font-bold mb-4 text-center">
          Expense Tracker
        </h1>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            className="w-full p-2 border rounded-lg"
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />

          <input
            className="w-full p-2 border rounded-lg"
            placeholder="Amount"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
          />

          <input
            className="w-full p-2 border rounded-lg"
            placeholder="Category"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          />

          <button className="w-full bg-purple-600 text-white p-2 rounded-lg hover:bg-purple-700">
            {editId ? "Update" : "Add"} Expense
          </button>
        </form>

        <div className="mt-6 space-y-2">
          {data.map((item) => (
            <div key={item._id} className="p-3 bg-gray-100 rounded-lg flex justify-between">
              <div>
                <p className="font-semibold">{item.title}</p>
                <p className="text-sm">₹{item.amount} - {item.category}</p>
              </div>
              <div className="space-x-2">
                <button onClick={() => handleEdit(item)}>✏️</button>
                <button onClick={() => handleDelete(item._id)}>🗑️</button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default App;