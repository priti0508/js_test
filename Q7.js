class Restaurant {
  constructor(restaurantName, location, rating) {
    this.restaurantName = restaurantName;
    this.location =location;
    this.rating = rating;
  }
}

console.log(new Restaurant("A", "mumbai", 6));