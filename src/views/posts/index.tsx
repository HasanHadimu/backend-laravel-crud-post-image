//import useState dan useEffect
import { useState, useEffect } from "react";

//import api
import api from "../../api";

//import Link
import { Link } from "react-router-dom";

export default function PostIndex() {
  //ini state
  const [posts, setPosts] = useState([]);

  //define method
  const fetchDataPosts = async () => {
    //fetch data from API with Axios
    await api.get("/api/posts").then((response) => {
      //assign response data to state "posts"
      setPosts(response.data.data.data);
    });
  };

  //run hook useEffect
  useEffect(() => {
    //call method "fetchDataPosts"
    fetchDataPosts();
  }, []);

  //method deletePost
  const deletePost = async (id, title) => {
    // Konfirmasi sebelum delete
    if (confirm(`Apakah Anda yakin ingin menghapus post "${title}"?`)) {
      try {
        //delete with api
        await api.delete(`/api/posts/${id}`);
        
        // Tampilkan alert sukses
        alert("Data Berhasil di hapus");
        
        //call method "fetchDataPosts"
        fetchDataPosts();
      } catch (error) {
        console.error("Error deleting post:", error);
        alert("Gagal menghapus data!");
      }
    }
  };

  return (
    <div className="container mt-5 mb-5">
      <div className="row">
        <div className="col-md-12">
          <Link
            to="/posts/create"
            className="btn btn-md btn-success rounded shadow border-0 mb-3"
          >
            ADD NEW POST
          </Link>
          <div className="card border-0 rounded shadow">
            <div className="card-body">
              <table className="table table-bordered">
                <thead className="bg-dark text-white">
                  <tr>
                    <th scope="col" style={{ width: "5%" }}>No</th>
                    <th scope="col" style={{ width: "20%" }}>Image</th>
                    <th scope="col" style={{ width: "20%" }}>Title</th>
                    <th scope="col" style={{ width: "40%" }}>Content</th>
                    <th scope="col" style={{ width: "15%" }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {posts.length > 0 ? (
                    posts.map((post, index) => (
                      <tr key={index}>
                        <td className="text-center">{index + 1}</td>
                        <td className="text-center">
                          <img
                            src={post.image_url}
                            alt={post.title}
                            width="200"
                            height="150"
                            className="rounded img-thumbnail"
                            style={{ objectFit: 'cover' }}
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = 'https://via.placeholder.com/200x150?text=No+Image';
                            }}
                          />
                        </td>
                        <td>
                          <strong>{post.title}</strong>
                          {post.formatted_date && (
                            <div className="text-muted small mt-1">
                              <i className="far fa-calendar-alt me-1"></i>
                              {post.formatted_date}
                            </div>
                          )}
                        </td>
                        <td>
                          <div className="text-truncate" style={{ maxWidth: '400px' }}>
                            {post.excerpt || post.content}
                          </div>
                        </td>
                        <td className="text-center">
                          <Link
                            to={`/posts/edit/${post.id}`}
                            className="btn btn-sm btn-primary rounded-sm shadow border-0 me-2"
                          >
                            <i className="fas fa-edit me-1"></i> EDIT
                          </Link>
                          <button
                            onClick={() => deletePost(post.id, post.title)}
                            className="btn btn-sm btn-danger rounded-sm shadow border-0"
                          >
                            <i className="fas fa-trash me-1"></i> DELETE
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="text-center">
                        <div className="alert alert-info mb-0">
                          <i className="fas fa-info-circle me-2"></i>
                          Data Belum Tersedia!
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}