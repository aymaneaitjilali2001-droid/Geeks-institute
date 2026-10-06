
function UserFavoriteAnimals({ favAnimals }) {
  return (
    <>
      <h3>My Favorite Animals</h3>

      <ul>
        {favAnimals.map((animal, index) => (
          <li key={index}>{animal}</li>
        ))}
      </ul>
    </>
  );
}

export default UserFavoriteAnimals;

