var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var DeliveryStaff = /** @class */ (function () {
    function DeliveryStaff() {
    }
    return DeliveryStaff;
}());
var DeliveryAgent = /** @class */ (function (_super) {
    __extends(DeliveryAgent, _super);
    function DeliveryAgent() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    DeliveryAgent.prototype.getSalary = function () { return 20000; };
    DeliveryAgent.prototype.getRole = function () { return "agent"; };
    return DeliveryAgent;
}(DeliveryStaff));
var Manager = /** @class */ (function (_super) {
    __extends(Manager, _super);
    function Manager() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Manager.prototype.getSalary = function () { return 50000; };
    Manager.prototype.getRole = function () { return "Manager"; };
    return Manager;
}(DeliveryStaff));
