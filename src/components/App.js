import {BrowserRouter, Route, Routes, Link, Navigate} from 'react-router-dom';
import Detail from "./pages/detail"
import Display from "./pages/display"
import Update from "./pages/update"

function App() {

  return (
    <div className="App">
      <h1 id="mainname">Music list</h1>
<BrowserRouter>
      <nav>
        <Link to="/list"><h3>목록</h3></Link>
        <Link to="/update"><h3>추가하기</h3></Link>
      </nav>
      <hr />

      <Routes>
        <Route path="/" element={<Navigate to="/list" replace />} />
        <Route path="/list" element={<Display />} />

        <Route path="/detail/:id" element={<Detail />} />

        <Route path="/update/:id" element={<Update />} />

        <Route path="/update" element={<Update />} /> {/*create*/}
      </Routes>
    </BrowserRouter>
    </div>
  );
}

export default App;