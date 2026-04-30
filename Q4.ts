abstract class DeliveryStaff1 {
  abstract getSalary(): number;
  abstract getRole(): string;
}

class deliveryAgent extends DeliveryStaff1 {
  getSalary(): number { return 20000; }
  getRole(): string { return "agent"; }
}

class manager extends DeliveryStaff1 {
  getSalary(): number { return 50000; }
  getRole(): string { return "Manager"; }
}