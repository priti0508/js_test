interface Service {
  provideService(): void;
}

class DeliveryAgent1 implements Service {
  provideService(): void {
    console.log("Providing best services");
  }
}
