import axios from 'axios';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AddStudent from './AddStudent';

function Home() {
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortAsc, setSortAsc] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:5000/api/students')
      .then(res => setStudents(res.data))
      .catch(err => console.error("Lỗi khi fetch danh sách:", err));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa học sinh này?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/students/${id}`);
      setStudents(prev => prev.filter(s => s._id !== id));
    } catch (err) {
      console.error("Lỗi khi xóa:", err);
    }
  };

  const filteredStudents = students.filter(s =>
  s.name.toLowerCase().includes(searchTerm.trim().toLowerCase())
);


  const sortedStudents = [...filteredStudents].sort((a, b) => {
    const nameA = a.name.toLowerCase();
    const nameB = b.name.toLowerCase();
    if (nameA < nameB) return sortAsc ? -1 : 1;
    if (nameA > nameB) return sortAsc ? 1 : -1;
    return 0;
  });

  return (
    <div style={{ padding: '20px' }}>
      <h1>Danh sách học sinh</h1>

      <AddStudent onAdded={(stu) => setStudents(prev => [...prev, stu])} />

      <input
        type="text"
        placeholder="Tìm kiếm theo tên..."
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
        style={{ marginRight: '10px' }}
      />

      <button onClick={() => setSortAsc(prev => !prev)}>
        Sắp xếp theo tên: {sortAsc ? 'A → Z' : 'Z → A'}
      </button>

      {sortedStudents.length === 0 ? (
        <p>Không có học sinh nào phù hợp</p>
      ) : (
        <table border="1" cellPadding="8" style={{ marginTop: '20px' }}>
          <thead>
            <tr>
              <th>Họ tên</th>
              <th>Tuổi</th>
              <th>Lớp</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {sortedStudents.map(s => (
              <tr key={s._id}>
                <td>{s.name}</td>
                <td>{s.age}</td>
                <td>{s.class}</td>
                <td>
                  <button onClick={() => navigate(`/edit/${s._id}`)}>Sửa</button>
                  <button onClick={() => handleDelete(s._id)}>Xóa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Home;
