import { useEffect } from "react"
import { useSelector, useDispatch } from "react-redux"
import { fetchPosts } from "../redux/postSlice"
import { Link, useNavigate } from "react-router-dom"
import './Post.css'

const Post = () => {

  const dispath = useDispatch()
  const navigate = useNavigate()


  const {posts, status, error } = useSelector( state => state.posts)

      useEffect(()=>{
        dispath(fetchPosts())
      },[])
      
      const gotoHome = () => {
      navigate('/home')
      }
    
  return (
    <div>
      <h1>Post</h1>
      <button onClick={gotoHome}>Home</button>
      {status === 'loading' && <p>loading...</p>}
      {status === 'succeeded' && (
        posts.map(( item )=>(
          <div key={item.id}>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
            <button className="simple-btn">
            <Link to={`/post/${item.id}`}> New Post</Link>
            </button>
          </div>
        ))
      )}
      
    </div>
  )
}

export default Post
