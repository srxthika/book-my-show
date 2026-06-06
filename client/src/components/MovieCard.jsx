const MovieCard = ({ movie }) => {
  return (
    <div style={styles.card}>
      <img src={movie.poster} alt={movie.title} style={styles.image} />
      <h3>{movie.title}</h3>
      <p>{movie.language}</p>
      <button style={styles.button}>Book Now</button>
    </div>
  );
};

const styles = {
  card: {
    width: "200px",
    padding: "10px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    textAlign: "center"
  },
  image: {
    width: "100%",
    borderRadius: "5px"
  },
  button: {
    backgroundColor: "#c4242d",
    color: "white",
    border: "none",
    padding: "8px",
    borderRadius: "5px",
    cursor: "pointer"
  }
};

export default MovieCard;
    