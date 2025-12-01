import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';


function Detail(){

    const { id } = useParams(); // URL에서 ID 추출
    const navigate = useNavigate();
    const [item, setItem] = useState(null);

useEffect(() =>{ 
        fetch(`https://69108baf7686c0e9c20ae745.mockapi.io/musics/${id}`)
        .then((Response) => Response.json())
        .then((data) => {setItem(data)} )
        }, [id]
      );

const deleteMusic = () => {
        if (window.confirm("정말 삭제하시겠습니까?")) {
            fetch(`https://69108baf7686c0e9c20ae745.mockapi.io/musics/${id}`, {
                method: "DELETE"
            }).then(() => {
                navigate('/list'); // 삭제 후 목록으로 이동
            });
        }
    }  
      
    if (!item) return <div>Loading...</div>;

return (
        <div id="music-detail">
            <h2>{item.title}</h2>
            <p><strong>Artist:</strong> {item.artist}</p>
            <p><strong>Album:</strong> {item.album}</p>
            <p><strong>Mood:</strong> {item.mood}</p>
            
            <button
                className="btn btn-danger btn-sm me-2"
                onClick={deleteMusic}
            >
                삭제
            </button>
            <Link to="/list">
                <button className="btn btn-secondary btn-sm">
                    목록으로
                </button>
            </Link>
        </div>
    );
}

export default Detail;


