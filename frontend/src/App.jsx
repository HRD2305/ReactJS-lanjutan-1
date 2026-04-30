import GenreAdmin from './GenreAdmin';
import AuthorAdmin from './AuthorAdmin';

function App() {
  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Dashboard Admin</h2>
      <div className="row">
        <div className="col-md-6">
          <GenreAdmin />
        </div>
        <div className="col-md-6">
          <AuthorAdmin />
        </div>
      </div>
    </div>
  );
}

export default App;