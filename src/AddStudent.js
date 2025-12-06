import axios from 'axios';
import { useState } from 'react';

function AddStudent({ onAdded }) {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [stuClass, setStuClass] = useState('');
  const [message, setMessage] = useState('');

  const handleAdd = async (e) => {
  e.preventDefault();

  if (!name || !age || !stuClass) {
    setMessage('Vui lòng nhập đầy đủ thông tin');
    return;
  }

  try {
    const newStu = { name, age: Number(age), class: stuClass };
    const res = await axios.post('http://localhost:5000/api/students', newStu);
    onAdded(res.data);
    setName('');
    setAge('');
    setStuClass('');
    setMessage('✅ Đã thêm học sinh thành công!');
    setTimeout(() => setMessage(''), 3000);
  } catch (err) {
    console.error("Lỗi khi thêm:", err.response?.data || err.message);
    setMessage('Lỗi khi thêm học sinh!');
  }
};


  return (
    <div>
      <form onSubmit={handleAdd} style={{ marginBottom: '10px' }}>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Họ tên" required />
        <input value={age} onChange={e => setAge(e.target.value)} placeholder="Tuổi" type="number" required />
        <input value={stuClass} onChange={e => setStuClass(e.target.value)} placeholder="Lớp" required />
        <button type="submit">Thêm học sinh</button>
      </form>
      {message && <p style={{ color: 'green' }}>{message}</p>}
    </div>
  );
}

export default AddStudent;
