import Common "common";

module {
  public type Appointment = {
    id : Common.Id;
    name : Text;
    phone : Text;
    serviceType : Text;
    preferredDate : Text;
    preferredTime : Text;
    createdAt : Common.Timestamp;
    status : Text;
  };
};
