import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function Display()  {

        const [music, setMusic] = useState([]);
        
useEffect(() =>{ 
        fetch("https://69108baf7686c0e9c20ae745.mockapi.io/musics")
        .then((Response) => Response.json())
        .then((data) => {setMusic(data)} )
        }, []
      );



      return (
        <ul id="music-list">
            {music.map((item) => (
                <li key={item.id}>
                    {item.title} ({item.mood}) from {item.album}, by {item.artist} 
                    <Link to={`/detail/${item.id}`}>
                        <button className="btn btn-secondary btn-sm ms-2">
                            상세
                        </button>
                    </Link>
                    <Link to={`/update/${item.id}`}>
                        <button className="btn btn-warning btn-sm ms-1">
                            수정
                        </button>
                    </Link>
                </li>
            ))}
        </ul>
    );


}

export default Display;
