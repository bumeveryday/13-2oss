import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function Update() {


    const { id } = useParams(); // ID가 있으면 수정 모드, 없으면 생성 모드
    const navigate = useNavigate();
    const isEditMode = Boolean(id);

const [inputs, setInputs] = useState({
        title: '', mood: '', album: '', artist: ''
    });

    const [changeCount, setChangeCount] = useState(0);
    const titleInputRef = useRef();

useEffect(() => {
        if (isEditMode) {
            fetch(`https://69108baf7686c0e9c20ae745.mockapi.io/musics/${id}`)
                .then(res => res.json())
                .then(data => setInputs({
                    title: data.title,
                    mood: data.mood,
                    album: data.album,
                    artist: data.artist
                }));
        }
    }, [id, isEditMode]);

const isFirstRender = useRef(true);

useEffect(() => {
        if (!isEditMode || isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }
        
        if (inputs.title && inputs.artist) {
            fetch(`https://69108baf7686c0e9c20ae745.mockapi.io/musics/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(inputs)
            })
            .then(res => res.json())
            .then(() => {
                console.log("Auto-saved!");
            });
        }

    }, [inputs, id, isEditMode]);


const onChange = (e) => {
        const { name, value } = e.target;
        setInputs({
            ...inputs, 
            [name]: value 
        });

        if (isEditMode) {
            setChangeCount(prev => prev + 1);
        }
    };

    const handleCreate = () => {
        // useRef를 이용한 유효성 검사
        if (inputs.title.length < 1) {
            alert("제목을 입력해주세요.");
            titleInputRef.current.focus(); // 빈 곳으로 포커스 이동
            return;
        }

        fetch("https://69108baf7686c0e9c20ae745.mockapi.io/musics", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(inputs)
        })
        .then(res => res.json())
        .then(() => {
            alert("생성되었습니다.");
            navigate('/list');
        });
    };

return (
<div>
            <h2>{isEditMode ? "음악 수정하기 (자동 저장됨)" : "새 음악 추가"}</h2>
            
            {isEditMode && <p>총 변경 횟수: {changeCount}</p>}

            <div className="mb-2">
                <input 
                    name="title" 
                    placeholder="제목" 
                    value={inputs.title} 
                    onChange={onChange} 
                    ref={titleInputRef} // Ref 연결
                />
            </div>
            <div className="mb-2">
                <input name="mood" placeholder="분위기" value={inputs.mood} onChange={onChange} />
            </div>
            <div className="mb-2">
                <input name="album" placeholder="앨범" value={inputs.album} onChange={onChange} />
            </div>
            <div className="mb-2">
                <input name="artist" placeholder="가수" value={inputs.artist} onChange={onChange} />
            </div>

            <div className="mt-3">
                {/* 수정 모드일 때는 제출 버튼 없음 (요구사항) */}
                {!isEditMode && (
                    <button className="btn btn-primary me-2" onClick={handleCreate}>
                        등록
                    </button>
                )}
                <button className="btn btn-secondary" onClick={() => navigate('/list')}>
                    목록으로
                </button>
            </div>
        </div>
    );
    
    };


export default Update;