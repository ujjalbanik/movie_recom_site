const MovieCard = ({ movie: {show} }) => {

  return (
    <div className='movie-card'>

        <img src={show.image ? show.image.medium : '/no-movie.png'} alt={show.name}/>

        <div className='mt-4'>
            <h3>{show.name}</h3>
        </div>

        <div className='content'>
            <div className='rating'>
                <img src="star.svg" alt="Start icon" />
                <p>{show.rating.average ? show.rating.average:'N/A'}</p>
            </div>

            <span>&bull;</span>
            <p className='lang'>{show.language}</p>

            <span>&bull;</span>
            <p className='year'>
                {show.premiered ? show.premiered.split('-')[0] : 'N/A'}
            </p>
        </div>


    </div>
  );
};

export default MovieCard
