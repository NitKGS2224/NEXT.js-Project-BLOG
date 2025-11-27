export default function LikeButon({ postId }) {
  const [likes, setLikes] = useState(0)
  const [liked, setLiked] = useState(false)
  const handlerLike = () => {
    if (!liked) {
      setLiked(false)
      setLikes(likes - 1)
    } else {
      setLiked(true)
      setLikes(likes + 1)
    }
  }

  return (
    <div>
      <button
        onClick={handlerLike}
        className={`px-4 py-2 rounded transition ${
        liked 
          ? 'bg-red-500 text-white' 
          : 'bg-gray-200 hover:bg-gray-300'
      }`}
      >
            {liked ? '❤️' : '🤍'} {likes} {likes === 1 ? 'Like' : 'Likes'}
      </button>
    </div>
  )

}