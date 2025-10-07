import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchPost } from "../redux/postSlice";
import { useNavigate, useParams } from "react-router-dom";
import Loading from "../components/common/Loading";

const PostShow = () => {
    const {id} = useParams()
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const {post, postStatus, postError} = useSelector( state => state.posts)

    useEffect(()=> {
        dispatch(fetchPost(id))
    }, []) 

    const gotoPost = () =>{
     navigate('/')
    }
  return (
    <div>
        <button onClick={gotoPost}>Back</button>
      <h2>PostShow</h2>
      {postStatus === 'loading' && <Loading/>}
      {postStatus === 'succeeded' && (
        <div>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
        </div>
      )}
    </div>
  )
}

export default PostShow
