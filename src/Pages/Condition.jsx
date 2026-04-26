function greeting({ isLoggedIn }) {
  return (
    <div>
      {isLoggedIn ? (

        <h1>Welcome back !</h1>
       
      ) : (
        <h2>Please sign in to continue </h2>
      )}
    </div>
  );
}
