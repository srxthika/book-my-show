import MovieCard from "../components/MovieCard";

const Movies = () => {
  const movies = [
    {
      id: 1,
      title: "Leo",
      language: "Tamil",
      poster: "https://via.placeholder.com/200x300"
    },
    {
      id: 2,
      title: "Jailer",
      language: "Tamil",
      poster: "https://via.placeholder.com/200x300"
    }
  ];

  return (
    <div style={styles.container}>
      {movies.map(movie => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    gap: "20px",
    padding: "20px"
  }
};

export default Movies;
