import Map "mo:core/Map";
import List "mo:core/List";
import Types "../types/appointment";
import Common "../types/common";
import Iter "mo:core/Iter";

module {
  public type Appointment = Types.Appointment;

  public func createAppointment(
    appointments : Map.Map<Common.Id, Appointment>,
    state : { var nextApptId : Common.Id },
    name : Text,
    phone : Text,
    serviceType : Text,
    preferredDate : Text,
    preferredTime : Text,
    createdAt : Common.Timestamp,
  ) : Appointment {
    let id = state.nextApptId;
    state.nextApptId += 1;
    let appt : Appointment = {
      id;
      name;
      phone;
      serviceType;
      preferredDate;
      preferredTime;
      createdAt;
      status = "pending";
    };
    appointments.add(id, appt);
    appt;
  };

  public func getAppointments(appointments : Map.Map<Common.Id, Appointment>) : [Appointment] {
    appointments.values().toArray();
  };

  public func updateAppointmentStatus(
    appointments : Map.Map<Common.Id, Appointment>,
    id : Common.Id,
    status : Text,
  ) : ?Appointment {
    switch (appointments.get(id)) {
      case null null;
      case (?existing) {
        let updated : Appointment = { existing with status };
        appointments.add(id, updated);
        ?updated;
      };
    };
  };
};
