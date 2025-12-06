import axios from 'axios';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [stuClass, setStuClass] = useState('');

  useEffect(() => {
    axios.get(`http://localhost:5000/api/students/${id}`)
      .then(res => {
        setName(res.data.name);
        setAge(res.data.age);
        setStuClass(res.data.class);
      })
      .catch(err => console.error(err));
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/api/students/${id}`, {
        name,
        age: Number(age),
        class: stuClass
      });
      navigate('/');
    } catch (err) {
      console.error("Lỗi khi cập nhật:", err);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Chỉnh sửa học sinh</h2>
      <form onSubmit={handleUpdate}>
        <input value={name} onChange={e => setName(e.target.value)} required />
        <input value={age} onChange={e => setAge(e.target.value)} type="number" required />
        <input value={stuClass} onChange={e => setStuClass(e.target.value)} required />
        <button type="submit">Lưu thay đổi</button>
      </form>
    </div>
  );
}

export default EditStudent;
